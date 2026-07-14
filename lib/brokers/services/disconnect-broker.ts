import "server-only";

import { decryptSecret } from "@/lib/crypto/secrets";
import { drizzleBrokerConnectionRepository } from "@/lib/brokers/drizzle-repository";
import { invalidateZerodhaSession } from "@/lib/brokers/zerodha/client";

/**
 * Disconnect a broker connection owned by the user.
 * Best-effort invalidates the Zerodha session, then deletes the row.
 */
export async function disconnectBrokerConnection(input: {
  userId: string;
  connectionId: string;
}): Promise<boolean> {
  const connection = await drizzleBrokerConnectionRepository.findByIdForUser(
    input.connectionId,
    input.userId,
  );

  if (!connection) {
    return false;
  }

  if (
    connection.broker === "zerodha" &&
    connection.accessTokenEncrypted
  ) {
    try {
      const accessToken = decryptSecret(connection.accessTokenEncrypted);
      await invalidateZerodhaSession(accessToken);
    } catch {
      // Proceed with local delete even if remote logout fails.
    }
  }

  return drizzleBrokerConnectionRepository.removeForUser(
    input.connectionId,
    input.userId,
  );
}
