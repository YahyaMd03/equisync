import type { Broker, ConnectionStatus } from "@/lib/db/enums";

export type CreateBrokerConnectionInput = {
  userId: string;
  broker: Broker;
  brokerAccountId: string;
  displayName?: string | null;
  status?: ConnectionStatus;
  accessTokenEncrypted?: string | null;
  refreshTokenEncrypted?: string | null;
  apiKeyEncrypted?: string | null;
  tokenExpiresAt?: Date | null;
  metadata?: Record<string, unknown>;
};

export type UpdateBrokerConnectionInput = {
  displayName?: string | null;
  status?: ConnectionStatus;
  accessTokenEncrypted?: string | null;
  refreshTokenEncrypted?: string | null;
  apiKeyEncrypted?: string | null;
  tokenExpiresAt?: Date | null;
  metadata?: Record<string, unknown>;
};

export type BrokerConnectionRecord = {
  id: string;
  userId: string;
  broker: Broker;
  brokerAccountId: string;
  displayName: string | null;
  status: ConnectionStatus;
  accessTokenEncrypted: string | null;
  refreshTokenEncrypted: string | null;
  apiKeyEncrypted: string | null;
  tokenExpiresAt: Date | null;
  metadata: Record<string, unknown> | null;
  createdAt: Date;
  updatedAt: Date;
};
