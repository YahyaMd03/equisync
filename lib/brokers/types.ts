import type { z } from "zod";
import type { Broker, ConnectionStatus } from "@/lib/db/enums";
import type {
  brokerConnectionRecordSchema,
  createBrokerConnectionSchema,
  updateBrokerConnectionSchema,
} from "./schemas";

export type CreateBrokerConnectionInput = z.infer<
  typeof createBrokerConnectionSchema
>;

export type UpdateBrokerConnectionInput = z.infer<
  typeof updateBrokerConnectionSchema
>;

export type BrokerConnectionRecord = z.infer<
  typeof brokerConnectionRecordSchema
>;

/** Safe connection shape for UI — never includes encrypted secrets. */
export type BrokerConnectionPublic = {
  id: string;
  broker: Broker;
  brokerAccountId: string;
  displayName: string | null;
  status: ConnectionStatus;
  tokenExpiresAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

/**
 * Port for broker connection persistence.
 * Concrete adapters (e.g. Drizzle) implement this interface.
 */
export interface BrokerConnectionRepository {
  listByUser(userId: string): Promise<BrokerConnectionRecord[]>;
  listByUserAndBroker(
    userId: string,
    broker: Broker,
  ): Promise<BrokerConnectionRecord[]>;
  findById(id: string): Promise<BrokerConnectionRecord | null>;
  findByIdForUser(
    id: string,
    userId: string,
  ): Promise<BrokerConnectionRecord | null>;
  findByUserBrokerAccount(
    userId: string,
    broker: Broker,
    brokerAccountId: string,
  ): Promise<BrokerConnectionRecord | null>;
  create(input: CreateBrokerConnectionInput): Promise<BrokerConnectionRecord>;
  update(
    id: string,
    input: UpdateBrokerConnectionInput,
  ): Promise<BrokerConnectionRecord | null>;
  updateStatus(
    id: string,
    status: ConnectionStatus,
  ): Promise<BrokerConnectionRecord | null>;
  remove(id: string): Promise<boolean>;
  removeForUser(id: string, userId: string): Promise<boolean>;
}
