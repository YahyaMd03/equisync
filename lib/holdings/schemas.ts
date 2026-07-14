import { z } from "zod";
import { BROKERS } from "@/lib/db/enums";

export const holdingBrokerSchema = z.enum(BROKERS);

export const rawHoldingSchema = z.record(z.string(), z.unknown());

export const upsertHoldingSchema = z.object({
  userId: z.string().min(1),
  brokerConnectionId: z.string().uuid(),
  broker: holdingBrokerSchema,
  tradingsymbol: z.string().min(1),
  exchange: z.string().min(1),
  isin: z.string().nullable().optional(),
  instrumentToken: z.number().int().nullable().optional(),
  product: z.string().nullable().optional(),
  quantity: z.number().int(),
  t1Quantity: z.number().int(),
  averagePrice: z.number(),
  lastPrice: z.number(),
  closePrice: z.number(),
  pnl: z.number(),
  dayChange: z.number(),
  dayChangePercentage: z.number(),
  raw: rawHoldingSchema.optional(),
  syncedAt: z.coerce.date(),
});

export const holdingRecordSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().min(1),
  brokerConnectionId: z.string().uuid(),
  broker: holdingBrokerSchema,
  tradingsymbol: z.string().min(1),
  exchange: z.string().min(1),
  isin: z.string().nullable(),
  instrumentToken: z.number().int().nullable(),
  product: z.string().nullable(),
  quantity: z.number().int(),
  t1Quantity: z.number().int(),
  averagePrice: z.number(),
  lastPrice: z.number(),
  closePrice: z.number(),
  pnl: z.number(),
  dayChange: z.number(),
  dayChangePercentage: z.number(),
  raw: rawHoldingSchema.nullable(),
  syncedAt: z.coerce.date(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});
