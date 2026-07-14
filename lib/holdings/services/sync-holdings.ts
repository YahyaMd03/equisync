import "server-only";

import {
  getZerodhaCredentialsForUser,
  markZerodhaConnectionExpired,
  BrokerCredentialsError,
} from "@/lib/brokers/zerodha/credentials";
import {
  getZerodhaHoldings,
  ZerodhaApiError,
} from "@/lib/brokers/zerodha/client";
import { drizzleHoldingsRepository } from "@/lib/holdings/drizzle-repository";
import { upsertHoldingSchema } from "@/lib/holdings/schemas";
import type { HoldingPublic, HoldingRecord } from "@/lib/holdings/types";

export type SyncHoldingsResult = {
  holdings: HoldingPublic[];
  syncedAt: Date;
  connectionId: string;
};

export function toPublicHolding(record: HoldingRecord): HoldingPublic {
  return {
    id: record.id,
    broker: record.broker,
    brokerConnectionId: record.brokerConnectionId,
    tradingsymbol: record.tradingsymbol,
    exchange: record.exchange,
    isin: record.isin,
    product: record.product,
    quantity: record.quantity,
    t1Quantity: record.t1Quantity,
    averagePrice: record.averagePrice,
    lastPrice: record.lastPrice,
    closePrice: record.closePrice,
    pnl: record.pnl,
    dayChange: record.dayChange,
    dayChangePercentage: record.dayChangePercentage,
    syncedAt: record.syncedAt,
  };
}

export async function listPublicHoldingsForUser(
  userId: string,
): Promise<HoldingPublic[]> {
  const rows = await drizzleHoldingsRepository.listByUser(userId);
  return rows.map(toPublicHolding);
}

/**
 * Pull equity holdings from Zerodha and replace the snapshot for that connection.
 */
export async function syncHoldingsForUser(
  userId: string,
): Promise<SyncHoldingsResult> {
  let credentials;
  try {
    credentials = await getZerodhaCredentialsForUser(userId);
  } catch (error) {
    if (error instanceof BrokerCredentialsError) {
      throw error;
    }
    throw error;
  }

  const { connection, apiKey, accessToken } = credentials;
  const syncedAt = new Date();

  let remoteHoldings;
  try {
    remoteHoldings = await getZerodhaHoldings({ apiKey, accessToken });
  } catch (error) {
    if (error instanceof ZerodhaApiError && error.isTokenError) {
      await markZerodhaConnectionExpired(connection.id);
      throw new BrokerCredentialsError(
        "Zerodha session expired. Reconnect to refresh your daily token.",
        "EXPIRED",
      );
    }
    throw error;
  }

  const upsertInputs = remoteHoldings
    .filter((item) => item.tradingsymbol && item.exchange)
    .map((item) =>
      upsertHoldingSchema.parse({
        userId,
        brokerConnectionId: connection.id,
        broker: "zerodha" as const,
        tradingsymbol: item.tradingsymbol,
        exchange: item.exchange,
        isin: item.isin,
        instrumentToken: item.instrumentToken,
        product: item.product,
        quantity: item.quantity,
        t1Quantity: item.t1Quantity,
        averagePrice: item.averagePrice,
        lastPrice: item.lastPrice,
        closePrice: item.closePrice,
        pnl: item.pnl,
        dayChange: item.dayChange,
        dayChangePercentage: item.dayChangePercentage,
        raw: item.raw,
        syncedAt,
      }),
    );

  const saved = await drizzleHoldingsRepository.replaceForConnection(
    userId,
    connection.id,
    upsertInputs,
  );

  return {
    holdings: saved.map(toPublicHolding),
    syncedAt,
    connectionId: connection.id,
  };
}

export { BrokerCredentialsError };
