import { cookies, headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { completeZerodhaConnect } from "@/lib/brokers/services/connect-zerodha";
import { verifyOAuthState } from "@/lib/brokers/zerodha/client";

const STATE_COOKIE = "zerodha_oauth_state";

function appBaseUrl(): string {
  return process.env.BETTER_AUTH_URL ?? "http://localhost:3000";
}

function redirectToBrokers(query: Record<string, string>): NextResponse {
  const url = new URL("/dashboard/brokers", appBaseUrl());
  for (const [key, value] of Object.entries(query)) {
    url.searchParams.set(key, value);
  }
  const response = NextResponse.redirect(url);
  response.cookies.delete(STATE_COOKIE);
  return response;
}

export async function GET(request: NextRequest) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.redirect(new URL("/login", appBaseUrl()));
  }

  const { searchParams } = request.nextUrl;
  const status = searchParams.get("status");
  const requestToken = searchParams.get("request_token");

  const cookieStore = await cookies();
  const stateCookie = cookieStore.get(STATE_COOKIE)?.value ?? null;

  if (status === "cancelled" || !requestToken) {
    return redirectToBrokers({
      error: "Zerodha connection was cancelled or missing a request token.",
    });
  }

  if (!stateCookie) {
    return redirectToBrokers({
      error: "OAuth state missing. Please try connecting again.",
    });
  }

  const stateUserId = verifyOAuthState(stateCookie);
  if (!stateUserId || stateUserId !== session.user.id) {
    return redirectToBrokers({
      error: "OAuth state mismatch. Please try connecting again.",
    });
  }

  try {
    await completeZerodhaConnect({
      userId: session.user.id,
      requestToken,
    });

    return redirectToBrokers({ connected: "zerodha" });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to connect Zerodha";
    return redirectToBrokers({ error: message });
  }
}
