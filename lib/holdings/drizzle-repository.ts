import "server-only";

import { and, asc, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { holding } from "@/lib/db/schema";
import type {
  HoldingRecord,
  HoldingsRepository,
  UpsertHoldingInput,
} from "./types";

function toRecord(row: typeof holding.$inferSelect): HoldingRecord {
  return {
    id: row.id,
    userId: row.userId,
    brokerConnectionId: row.brokerConnectionId,
    broker: row.broker,
    tradingsymbol: row.tradingsymbol,
    exchange: row.exchange,
    isin: row.isin,
    instrumentToken: row.instrumentToken,
    product: row.product,
    quantity: row.quantity,
    t1Quantity: row.t1Quantity,
    averagePrice: row.averagePrice,
    lastPrice: row.lastPrice,
    closePrice: row.closePrice,
    pnl: row.pnl,
    dayChange: row.dayChange,
    dayChangePercentage: row.dayChangePercentage,
    raw: (row.raw as Record<string, unknown> | null) ?? null,
    syncedAt: row.syncedAt,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export const drizzleHoldingsRepository: HoldingsRepository = {
  async listByUser(userId: string): Promise<HoldingRecord[]> {
    const rows = await db
      .select()
      .from(holding)
      .where(eq(holding.userId, userId))
      .orderBy(desc(holding.syncedAt), asc(holding.tradingsymbol));

    return rows.map(toRecord);
  },

  async listByConnection(
    userId: string,
    brokerConnectionId: string,
  ): Promise<HoldingRecord[]> {
    const rows = await db
      .select()
      .from(holding)
      .where(
        and(
          eq(holding.userId, userId),
          eq(holding.brokerConnectionId, brokerConnectionId),
        ),
      )
      .orderBy(asc(holding.tradingsymbol));

    return rows.map(toRecord);
  },
  async replaceForConnection(
    userId: string,
    brokerConnectionId: string,
    holdings: UpsertHoldingInput[],
  ): Promise<HoldingRecord[]> {
    return db.transaction(async (tx) => {
      await tx
        .delete(holding)
        .where(
          and(
            eq(holding.userId, userId),
            eq(holding.brokerConnectionId, brokerConnectionId),
          ),
        );

      if (holdings.length === 0) {
        return [];
      }

      const rows = await tx
        .insert(holding)
        .values(
          holdings.map((item) => ({
            userId: item.userId,
            brokerConnectionId: item.brokerConnectionId,
            broker: item.broker,
            tradingsymbol: item.tradingsymbol,
            exchange: item.exchange,
            isin: item.isin ?? null,
            instrumentToken: item.instrumentToken ?? null,
            product: item.product ?? null,
            quantity: item.quantity,
            t1Quantity: item.t1Quantity,
            averagePrice: item.averagePrice,
            lastPrice: item.lastPrice,
            closePrice: item.closePrice,
            pnl: item.pnl,
            dayChange: item.dayChange,
            dayChangePercentage: item.dayChangePercentage,
            raw: item.raw ?? {},
            syncedAt: item.syncedAt,
          })),
        )
        .returning();

      return rows.map(toRecord);
    });
  },

  async deleteByConnection(
    userId: string,
    brokerConnectionId: string,
  ): Promise<number> {
    const deleted = await db
      .delete(holding)
      .where(
        and(
          eq(holding.userId, userId),
          eq(holding.brokerConnectionId, brokerConnectionId),
        ),
      )
      .returning({ id: holding.id });

    return deleted.length;
  },
};
