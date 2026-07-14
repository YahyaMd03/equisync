import { z } from "zod";
import { BROKERS, CONNECTION_STATUSES } from "@/lib/db/enums";

export const brokerSchema = z.enum(BROKERS);
export const connectionStatusSchema = z.enum(CONNECTION_STATUSES);

export const metadataSchema = z.record(z.string(), z.unknown());

export const createBrokerConnectionSchema = z.object({
  userId: z.string().min(1),
  broker: brokerSchema,
  brokerAccountId: z.string().min(1),
  displayName: z.string().nullable().optional(),
  status: connectionStatusSchema.optional(),
  accessTokenEncrypted: z.string().nullable().optional(),
  refreshTokenEncrypted: z.string().nullable().optional(),
  apiKeyEncrypted: z.string().nullable().optional(),
  tokenExpiresAt: z.coerce.date().nullable().optional(),
  metadata: metadataSchema.optional(),
});

export const updateBrokerConnectionSchema = z.object({
  displayName: z.string().nullable().optional(),
  status: connectionStatusSchema.optional(),
  accessTokenEncrypted: z.string().nullable().optional(),
  refreshTokenEncrypted: z.string().nullable().optional(),
  apiKeyEncrypted: z.string().nullable().optional(),
  tokenExpiresAt: z.coerce.date().nullable().optional(),
  metadata: metadataSchema.optional(),
});

export const brokerConnectionRecordSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().min(1),
  broker: brokerSchema,
  brokerAccountId: z.string().min(1),
  displayName: z.string().nullable(),
  status: connectionStatusSchema,
  accessTokenEncrypted: z.string().nullable(),
  refreshTokenEncrypted: z.string().nullable(),
  apiKeyEncrypted: z.string().nullable(),
  tokenExpiresAt: z.coerce.date().nullable(),
  metadata: metadataSchema.nullable(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});
