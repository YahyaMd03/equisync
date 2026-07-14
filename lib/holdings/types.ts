import type { z } from "zod";
import type { Broker } from "@/lib/db/enums";
import type { holdingRecordSchema, upsertHoldingSchema } from "./schemas";

export type UpsertHoldingInput = z.infer<typeof upsertHoldingSchema>;
export type HoldingRecord = z.infer<typeof holdingRecordSchema>;

/** Safe holding shape for UI — no broker secrets. */
export type HoldingPublic = {
  id: string;
  broker: Broker;
  brokerConnectionId: string;
  tradingsymbol: string;
  exchange: string;
  isin: string | null;
  product: string | null;
  quantity: number;
  t1Quantity: number;
  averagePrice: number;
  lastPrice: number;
  closePrice: number;
  pnl: number;
  dayChange: number;
  dayChangePercentage: number;
  syncedAt: Date;
};

/**
 * Port for holdings persistence.
 */
export interface HoldingsRepository {
  listByUser(userId: string): Promise<HoldingRecord[]>;
  listByConnection(
    userId: string,
    brokerConnectionId: string,
  ): Promise<HoldingRecord[]>;
  replaceForConnection(
    userId: string,
    brokerConnectionId: string,
    holdings: UpsertHoldingInput[],
  ): Promise<HoldingRecord[]>;
  deleteByConnection(
    userId: string,
    brokerConnectionId: string,
  ): Promise<number>;
}
