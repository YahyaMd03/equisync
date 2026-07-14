import { relations } from "drizzle-orm";
import {
  index,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import { user } from "./auth";

export const brokerEnum = pgEnum("broker", ["zerodha", "dhan"]);
export const connectionStatusEnum = pgEnum("connection_status", [
  "pending",
  "connected",
  "disconnected",
  "expired",
  "error",
  "revoked",
]);

export const brokerConnection = pgTable(
  "broker_connection",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    broker: brokerEnum("broker").notNull(),
    brokerAccountId: text("broker_account_id").notNull(),
    displayName: text("display_name"),
    status: connectionStatusEnum("status").notNull().default("pending"),
    // Encryption placeholders — store ciphertext once encryption is implemented
    accessTokenEncrypted: text("access_token_encrypted"),
    refreshTokenEncrypted: text("refresh_token_encrypted"),
    apiKeyEncrypted: text("api_key_encrypted"),
    tokenExpiresAt: timestamp("token_expires_at", { withTimezone: true }),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    uniqueIndex("broker_connection_user_broker_account_uidx").on(
      table.userId,
      table.broker,
      table.brokerAccountId,
    ),
    index("broker_connection_user_id_idx").on(table.userId),
    index("broker_connection_user_broker_idx").on(table.userId, table.broker),
    index("broker_connection_status_idx").on(table.status),
  ],
);

export const brokerConnectionRelations = relations(
  brokerConnection,
  ({ one }) => ({
    user: one(user, {
      fields: [brokerConnection.userId],
      references: [user.id],
    }),
  }),
);
