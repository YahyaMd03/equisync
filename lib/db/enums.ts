export const BROKERS = ["zerodha", "dhan"] as const;
export type Broker = (typeof BROKERS)[number];

export const CONNECTION_STATUSES = [
  "pending",
  "connected",
  "disconnected",
  "expired",
  "error",
  "revoked",
] as const;
export type ConnectionStatus = (typeof CONNECTION_STATUSES)[number];
