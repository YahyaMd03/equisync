import "server-only";

import { decryptSecret } from "@/lib/crypto/secrets";
import { drizzleBrokerConnectionRepository } from "@/lib/brokers/drizzle-repository";
import type { BrokerConnectionRecord } from "@/lib/brokers/types";

export class BrokerCredentialsError extends Error {
  readonly code:
    | "NO_CONNECTION"
    | "EXPIRED"
    | "MISSING_TOKENS"
    | "NOT_CONNECTED";

  constructor(
    message: string,
    code: BrokerCredentialsError["code"],
  ) {
    super(message);
    this.name = "BrokerCredentialsError";
    this.code = code;
  }
}

export type ZerodhaCredentials = {
  connection: BrokerConnectionRecord;
  apiKey: string;
  accessToken: string;
};

/**
 * Load and decrypt Zerodha credentials for a user.
 * Marks the connection expired when tokenExpiresAt is in the past.
 */
export async function getZerodhaCredentialsForUser(
  userId: string,
): Promise<ZerodhaCredentials> {
  const connections =
    await drizzleBrokerConnectionRepository.listByUserAndBroker(
      userId,
      "zerodha",
    );

  const connection =
    connections.find(
      (row) => row.status === "connected" || row.status === "expired",
    ) ?? connections[0];

  if (!connection) {
    throw new BrokerCredentialsError(
      "No Zerodha connection found. Connect a broker first.",
      "NO_CONNECTION",
    );
  }

  if (
    connection.status === "revoked" ||
    connection.status === "disconnected"
  ) {
    throw new BrokerCredentialsError(
      "Zerodha is disconnected. Reconnect to sync holdings.",
      "NOT_CONNECTED",
    );
  }

  const expiredByTime =
    connection.tokenExpiresAt !== null &&
    connection.tokenExpiresAt.getTime() < Date.now();

  if (expiredByTime || connection.status === "expired") {
    if (connection.status !== "expired") {
      await drizzleBrokerConnectionRepository.updateStatus(
        connection.id,
        "expired",
      );
    }
    throw new BrokerCredentialsError(
      "Zerodha session expired. Reconnect to refresh your daily token.",
      "EXPIRED",
    );
  }

  if (!connection.accessTokenEncrypted || !connection.apiKeyEncrypted) {
    throw new BrokerCredentialsError(
      "Zerodha connection is missing credentials. Reconnect your broker.",
      "MISSING_TOKENS",
    );
  }

  return {
    connection,
    apiKey: decryptSecret(connection.apiKeyEncrypted),
    accessToken: decryptSecret(connection.accessTokenEncrypted),
  };
}

export async function markZerodhaConnectionExpired(
  connectionId: string,
): Promise<void> {
  await drizzleBrokerConnectionRepository.updateStatus(connectionId, "expired");
}
