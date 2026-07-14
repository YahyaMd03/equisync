export { SUPPORTED_BROKERS } from "./catalog";
export type { BrokerAvailability, SupportedBroker } from "./catalog";

export {
  brokerSchema,
  connectionStatusSchema,
  createBrokerConnectionSchema,
  updateBrokerConnectionSchema,
  brokerConnectionRecordSchema,
  metadataSchema,
} from "./schemas";

export type {
  BrokerConnectionPublic,
  BrokerConnectionRecord,
  BrokerConnectionRepository,
  CreateBrokerConnectionInput,
  UpdateBrokerConnectionInput,
} from "./types";

// Drizzle adapter is server-only — import from "@/lib/brokers/drizzle-repository"
// (never from this barrel in Client Components).
