import "server-only";

import { createHash, createHmac, randomBytes, timingSafeEqual } from "crypto";
import { encryptSecret } from "@/lib/crypto/secrets";

const KITE_LOGIN_URL = "https://kite.zerodha.com/connect/login";
const KITE_API_ROOT = "https://api.kite.trade";
const KITE_VERSION = "3";

export type ZerodhaSession = {
  accessToken: string;
  userId: string;
  userName: string;
  email: string | null;
  broker: string | null;
  loginTime: string | null;
};

function requireZerodhaCredentials(): { apiKey: string; apiSecret: string } {
  const apiKey = process.env.ZERODHA_API_KEY;
  const apiSecret = process.env.ZERODHA_API_SECRET;

  if (!apiKey || !apiSecret) {
    throw new Error("ZERODHA_API_KEY and ZERODHA_API_SECRET must be set");
  }

  return { apiKey, apiSecret };
}

function getStateSecret(): string {
  const secret =
    process.env.BETTER_AUTH_SECRET ?? process.env.ENCRYPTION_KEY ?? null;
  if (!secret) {
    throw new Error("BETTER_AUTH_SECRET or ENCRYPTION_KEY must be set for OAuth state");
  }
  return secret;
}

/** Build the Kite Connect login URL for the configured api_key. */
export function getZerodhaLoginUrl(): string {
  const { apiKey } = requireZerodhaCredentials();
  const url = new URL(KITE_LOGIN_URL);
  url.searchParams.set("v", KITE_VERSION);
  url.searchParams.set("api_key", apiKey);
  return url.toString();
}

/**
 * Create a signed OAuth state binding the flow to a user.
 * Format: userId.nonce.signature (HMAC-SHA256 hex)
 */
export function createOAuthState(userId: string): string {
  const nonce = randomBytes(16).toString("hex");
  const payload = `${userId}.${nonce}`;
  const signature = createHmac("sha256", getStateSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${signature}`;
}

/** Verify signed state and return the bound userId, or null if invalid. */
export function verifyOAuthState(state: string): string | null {
  const parts = state.split(".");
  if (parts.length !== 3) {
    return null;
  }

  const [userId, nonce, signature] = parts;
  if (!userId || !nonce || !signature) {
    return null;
  }

  const payload = `${userId}.${nonce}`;
  const expected = createHmac("sha256", getStateSecret())
    .update(payload)
    .digest("hex");

  const sigBuf = Buffer.from(signature, "utf8");
  const expectedBuf = Buffer.from(expected, "utf8");
  if (
    sigBuf.length !== expectedBuf.length ||
    !timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return null;
  }

  return userId;
}

function checksum(
  apiKey: string,
  requestToken: string,
  apiSecret: string,
): string {
  return createHash("sha256")
    .update(apiKey + requestToken + apiSecret)
    .digest("hex");
}

/**
 * Exchange a one-time request_token for a Kite access_token session.
 */
export async function exchangeZerodhaRequestToken(
  requestToken: string,
): Promise<ZerodhaSession> {
  const { apiKey, apiSecret } = requireZerodhaCredentials();

  const body = new URLSearchParams({
    api_key: apiKey,
    request_token: requestToken,
    checksum: checksum(apiKey, requestToken, apiSecret),
  });

  const response = await fetch(`${KITE_API_ROOT}/session/token`, {
    method: "POST",
    headers: {
      "X-Kite-Version": KITE_VERSION,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });

  const json = (await response.json()) as {
    status?: string;
    message?: string;
    data?: {
      access_token?: string;
      user_id?: string;
      user_name?: string;
      email?: string;
      broker?: string;
      login_time?: string;
    };
  };

  if (!response.ok || json.status !== "success" || !json.data?.access_token) {
    throw new Error(
      json.message ?? `Zerodha token exchange failed (${response.status})`,
    );
  }

  const data = json.data;
  if (!data.user_id || !data.access_token) {
    throw new Error("Zerodha token response missing user_id or access_token");
  }

  return {
    accessToken: data.access_token,
    userId: data.user_id,
    userName: data.user_name ?? data.user_id,
    email: data.email ?? null,
    broker: data.broker ?? null,
    loginTime: data.login_time ?? null,
  };
}

/** Invalidate a Kite session (best-effort). */
export async function invalidateZerodhaSession(
  accessToken: string,
): Promise<void> {
  const { apiKey } = requireZerodhaCredentials();

  const url = new URL(`${KITE_API_ROOT}/session/token`);
  url.searchParams.set("api_key", apiKey);
  url.searchParams.set("access_token", accessToken);

  await fetch(url, {
    method: "DELETE",
    headers: {
      "X-Kite-Version": KITE_VERSION,
      Authorization: `token ${apiKey}:${accessToken}`,
    },
  }).catch(() => {
    // Best-effort logout — local revoke still proceeds.
  });
}

/** Encrypt the app's API key for storage alongside the connection. */
export function encryptZerodhaApiKey(): string {
  const { apiKey } = requireZerodhaCredentials();
  return encryptSecret(apiKey);
}

/**
 * Zerodha access tokens expire at ~6:00 AM IST the next calendar day.
 * Return that instant as a Date (IST = UTC+5:30 → 00:30 UTC).
 */
export function nextZerodhaTokenExpiry(from: Date = new Date()): Date {
  const istOffsetMs = 5.5 * 60 * 60 * 1000;
  const istNow = new Date(from.getTime() + istOffsetMs);

  const expiryIst = new Date(
    Date.UTC(
      istNow.getUTCFullYear(),
      istNow.getUTCMonth(),
      istNow.getUTCDate(),
      6,
      0,
      0,
      0,
    ),
  );

  // If we're already past 6 AM IST today, roll to tomorrow 6 AM IST.
  if (istNow >= expiryIst) {
    expiryIst.setUTCDate(expiryIst.getUTCDate() + 1);
  }

  return new Date(expiryIst.getTime() - istOffsetMs);
}

export class ZerodhaApiError extends Error {
  readonly statusCode: number;
  readonly errorType: string | null;

  constructor(message: string, statusCode: number, errorType?: string | null) {
    super(message);
    this.name = "ZerodhaApiError";
    this.statusCode = statusCode;
    this.errorType = errorType ?? null;
  }

  get isTokenError(): boolean {
    return (
      this.statusCode === 403 ||
      this.errorType === "TokenException" ||
      /token|session|expired|invalid/i.test(this.message)
    );
  }
}

export type ZerodhaHolding = {
  tradingsymbol: string;
  exchange: string;
  isin: string | null;
  instrumentToken: number | null;
  product: string | null;
  quantity: number;
  t1Quantity: number;
  averagePrice: number;
  lastPrice: number;
  closePrice: number;
  pnl: number;
  dayChange: number;
  dayChangePercentage: number;
  raw: Record<string, unknown>;
};

type KiteJsonResponse<T> = {
  status?: string;
  message?: string;
  error_type?: string;
  data?: T;
};

/**
 * Authenticated Kite Connect request helper.
 */
export async function kiteFetch<T>(
  path: string,
  credentials: { apiKey: string; accessToken: string },
  init?: RequestInit,
): Promise<T> {
  const url = path.startsWith("http")
    ? path
    : `${KITE_API_ROOT}${path.startsWith("/") ? path : `/${path}`}`;

  const response = await fetch(url, {
    ...init,
    headers: {
      "X-Kite-Version": KITE_VERSION,
      Authorization: `token ${credentials.apiKey}:${credentials.accessToken}`,
      ...(init?.headers ?? {}),
    },
  });

  const json = (await response.json()) as KiteJsonResponse<T>;

  if (!response.ok || json.status !== "success") {
    throw new ZerodhaApiError(
      json.message ?? `Kite API request failed (${response.status})`,
      response.status,
      json.error_type ?? null,
    );
  }

  return json.data as T;
}

type KiteHoldingRaw = {
  tradingsymbol?: string;
  exchange?: string;
  isin?: string;
  instrument_token?: number;
  product?: string;
  quantity?: number;
  t1_quantity?: number;
  average_price?: number;
  last_price?: number;
  close_price?: number;
  pnl?: number;
  day_change?: number;
  day_change_percentage?: number;
  [key: string]: unknown;
};

/** Fetch equity holdings for the authenticated Zerodha session. */
export async function getZerodhaHoldings(credentials: {
  apiKey: string;
  accessToken: string;
}): Promise<ZerodhaHolding[]> {
  const data = await kiteFetch<KiteHoldingRaw[]>(
    "/portfolio/holdings",
    credentials,
  );

  return (data ?? []).map((item) => ({
    tradingsymbol: String(item.tradingsymbol ?? ""),
    exchange: String(item.exchange ?? ""),
    isin: item.isin ? String(item.isin) : null,
    instrumentToken:
      typeof item.instrument_token === "number" ? item.instrument_token : null,
    product: item.product ? String(item.product) : null,
    quantity: Number(item.quantity ?? 0),
    t1Quantity: Number(item.t1_quantity ?? 0),
    averagePrice: Number(item.average_price ?? 0),
    lastPrice: Number(item.last_price ?? 0),
    closePrice: Number(item.close_price ?? 0),
    pnl: Number(item.pnl ?? 0),
    dayChange: Number(item.day_change ?? 0),
    dayChangePercentage: Number(item.day_change_percentage ?? 0),
    raw: item as Record<string, unknown>,
  }));
}
