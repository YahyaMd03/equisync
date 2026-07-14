import "server-only";

import { and, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { brokerConnection } from "@/lib/db/schema";
import type { Broker, ConnectionStatus } from "@/lib/db/enums";
import type {
  BrokerConnectionRecord,
  BrokerConnectionRepository,
  CreateBrokerConnectionInput,
  UpdateBrokerConnectionInput,
} from "./types";

function toRecord(
  row: typeof brokerConnection.$inferSelect,
): BrokerConnectionRecord {
  return {
    id: row.id,
    userId: row.userId,
    broker: row.broker,
    brokerAccountId: row.brokerAccountId,
    displayName: row.displayName,
    status: row.status,
    accessTokenEncrypted: row.accessTokenEncrypted,
    refreshTokenEncrypted: row.refreshTokenEncrypted,
    apiKeyEncrypted: row.apiKeyEncrypted,
    tokenExpiresAt: row.tokenExpiresAt,
    metadata: (row.metadata as Record<string, unknown> | null) ?? null,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export const drizzleBrokerConnectionRepository: BrokerConnectionRepository = {
  async listByUser(userId: string): Promise<BrokerConnectionRecord[]> {
    const rows = await db
      .select()
      .from(brokerConnection)
      .where(eq(brokerConnection.userId, userId))
      .orderBy(desc(brokerConnection.createdAt));

    return rows.map(toRecord);
  },

  async listByUserAndBroker(
    userId: string,
    broker: Broker,
  ): Promise<BrokerConnectionRecord[]> {
    const rows = await db
      .select()
      .from(brokerConnection)
      .where(
        and(
          eq(brokerConnection.userId, userId),
          eq(brokerConnection.broker, broker),
        ),
      )
      .orderBy(desc(brokerConnection.createdAt));

    return rows.map(toRecord);
  },

  async findById(id: string): Promise<BrokerConnectionRecord | null> {
    const [row] = await db
      .select()
      .from(brokerConnection)
      .where(eq(brokerConnection.id, id))
      .limit(1);

    return row ? toRecord(row) : null;
  },

  async findByIdForUser(
    id: string,
    userId: string,
  ): Promise<BrokerConnectionRecord | null> {
    const [row] = await db
      .select()
      .from(brokerConnection)
      .where(
        and(eq(brokerConnection.id, id), eq(brokerConnection.userId, userId)),
      )
      .limit(1);

    return row ? toRecord(row) : null;
  },

  async findByUserBrokerAccount(
    userId: string,
    broker: Broker,
    brokerAccountId: string,
  ): Promise<BrokerConnectionRecord | null> {
    const [row] = await db
      .select()
      .from(brokerConnection)
      .where(
        and(
          eq(brokerConnection.userId, userId),
          eq(brokerConnection.broker, broker),
          eq(brokerConnection.brokerAccountId, brokerAccountId),
        ),
      )
      .limit(1);

    return row ? toRecord(row) : null;
  },

  async create(
    input: CreateBrokerConnectionInput,
  ): Promise<BrokerConnectionRecord> {
    const [row] = await db
      .insert(brokerConnection)
      .values({
        userId: input.userId,
        broker: input.broker,
        brokerAccountId: input.brokerAccountId,
        displayName: input.displayName ?? null,
        status: input.status ?? "pending",
        accessTokenEncrypted: input.accessTokenEncrypted ?? null,
        refreshTokenEncrypted: input.refreshTokenEncrypted ?? null,
        apiKeyEncrypted: input.apiKeyEncrypted ?? null,
        tokenExpiresAt: input.tokenExpiresAt ?? null,
        metadata: input.metadata ?? {},
      })
      .returning();

    return toRecord(row);
  },

  async update(
    id: string,
    input: UpdateBrokerConnectionInput,
  ): Promise<BrokerConnectionRecord | null> {
    const [row] = await db
      .update(brokerConnection)
      .set(input)
      .where(eq(brokerConnection.id, id))
      .returning();

    return row ? toRecord(row) : null;
  },

  async updateStatus(
    id: string,
    status: ConnectionStatus,
  ): Promise<BrokerConnectionRecord | null> {
    return drizzleBrokerConnectionRepository.update(id, { status });
  },

  async remove(id: string): Promise<boolean> {
    const deleted = await db
      .delete(brokerConnection)
      .where(eq(brokerConnection.id, id))
      .returning({ id: brokerConnection.id });

    return deleted.length > 0;
  },

  async removeForUser(id: string, userId: string): Promise<boolean> {
    const deleted = await db
      .delete(brokerConnection)
      .where(
        and(eq(brokerConnection.id, id), eq(brokerConnection.userId, userId)),
      )
      .returning({ id: brokerConnection.id });

    return deleted.length > 0;
  },
};
