import "server-only";

import { encryptSecret } from "@/lib/crypto/secrets";
import {
  createBrokerConnectionSchema,
  updateBrokerConnectionSchema,
} from "@/lib/brokers/schemas";
import { drizzleBrokerConnectionRepository } from "@/lib/brokers/drizzle-repository";
import type {
  BrokerConnectionPublic,
  BrokerConnectionRecord,
} from "@/lib/brokers/types";
import {
  encryptZerodhaApiKey,
  exchangeZerodhaRequestToken,
  nextZerodhaTokenExpiry,
  type ZerodhaSession,
} from "@/lib/brokers/zerodha/client";

export type { BrokerConnectionPublic };

/** Strip encrypted secrets before sending connection data to the client. */
export function toPublicConnection(
  record: BrokerConnectionRecord,
): BrokerConnectionPublic {
  return {
    id: record.id,
    broker: record.broker,
    brokerAccountId: record.brokerAccountId,
    displayName: record.displayName,
    status: record.status,
    tokenExpiresAt: record.tokenExpiresAt,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  };
}

export async function listPublicConnectionsForUser(
  userId: string,
): Promise<BrokerConnectionPublic[]> {
  const rows = await drizzleBrokerConnectionRepository.listByUser(userId);
  return rows
    .filter((row) => row.status !== "revoked")
    .map(toPublicConnection);
}

/**
 * Complete Zerodha OAuth: exchange request_token, encrypt secrets, upsert connection.
 */
export async function completeZerodhaConnect(input: {
  userId: string;
  requestToken: string;
}): Promise<BrokerConnectionPublic> {
  const session = await exchangeZerodhaRequestToken(input.requestToken);
  return upsertZerodhaConnection(input.userId, session);
}

async function upsertZerodhaConnection(
  userId: string,
  session: ZerodhaSession,
): Promise<BrokerConnectionPublic> {
  const accessTokenEncrypted = encryptSecret(session.accessToken);
  const apiKeyEncrypted = encryptZerodhaApiKey();
  const tokenExpiresAt = nextZerodhaTokenExpiry();
  const metadata = {
    email: session.email,
    kiteBroker: session.broker,
    loginTime: session.loginTime,
  };

  const existing =
    await drizzleBrokerConnectionRepository.findByUserBrokerAccount(
      userId,
      "zerodha",
      session.userId,
    );

  if (existing) {
    const updateInput = updateBrokerConnectionSchema.parse({
      displayName: session.userName,
      status: "connected",
      accessTokenEncrypted,
      refreshTokenEncrypted: null,
      apiKeyEncrypted,
      tokenExpiresAt,
      metadata,
    });

    const updated = await drizzleBrokerConnectionRepository.update(
      existing.id,
      updateInput,
    );

    if (!updated) {
      throw new Error("Failed to update Zerodha connection");
    }

    return toPublicConnection(updated);
  }

  const createInput = createBrokerConnectionSchema.parse({
    userId,
    broker: "zerodha",
    brokerAccountId: session.userId,
    displayName: session.userName,
    status: "connected",
    accessTokenEncrypted,
    refreshTokenEncrypted: null,
    apiKeyEncrypted,
    tokenExpiresAt,
    metadata,
  });

  const created = await drizzleBrokerConnectionRepository.create(createInput);

  return toPublicConnection(created);
}
