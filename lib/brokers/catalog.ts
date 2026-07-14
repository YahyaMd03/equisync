import type { Broker } from "@/lib/db/enums";

export const BROKER_AVAILABILITIES = ["coming_soon", "available"] as const;
export type BrokerAvailability = (typeof BROKER_AVAILABILITIES)[number];

export type SupportedBroker = {
  id: Broker;
  name: string;
  description: string;
  availability: BrokerAvailability;
};

/**
 * Product catalog of brokers users can connect.
 * Distinct from BrokerConnection rows (persisted installations).
 */
export const SUPPORTED_BROKERS: readonly SupportedBroker[] = [
  {
    id: "zerodha",
    name: "Zerodha",
    description:
      "Connect your Zerodha trading account to sync holdings and place orders.",
    availability: "coming_soon",
  },
  {
    id: "dhan",
    name: "Dhan",
    description:
      "Connect your Dhan trading account to sync holdings and place orders.",
    availability: "coming_soon",
  },
] as const;
