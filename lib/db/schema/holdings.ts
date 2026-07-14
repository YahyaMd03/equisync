import { relations } from "drizzle-orm";
import {
  doublePrecision,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import { user } from "./auth";
import { brokerConnection, brokerEnum } from "./broker-connections";

export const holding = pgTable(
  "holding",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    brokerConnectionId: uuid("broker_connection_id")
      .notNull()
      .references(() => brokerConnection.id, { onDelete: "cascade" }),
    broker: brokerEnum("broker").notNull(),
    tradingsymbol: text("tradingsymbol").notNull(),
    exchange: text("exchange").notNull(),
    isin: text("isin"),
    instrumentToken: integer("instrument_token"),
    product: text("product"),
    quantity: integer("quantity").notNull().default(0),
    t1Quantity: integer("t1_quantity").notNull().default(0),
    averagePrice: doublePrecision("average_price").notNull().default(0),
    lastPrice: doublePrecision("last_price").notNull().default(0),
    closePrice: doublePrecision("close_price").notNull().default(0),
    pnl: doublePrecision("pnl").notNull().default(0),
    dayChange: doublePrecision("day_change").notNull().default(0),
    dayChangePercentage: doublePrecision("day_change_percentage")
      .notNull()
      .default(0),
    raw: jsonb("raw").$type<Record<string, unknown>>().default({}),
    syncedAt: timestamp("synced_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    uniqueIndex("holding_connection_exchange_symbol_uidx").on(
      table.brokerConnectionId,
      table.exchange,
      table.tradingsymbol,
    ),
    index("holding_user_id_idx").on(table.userId),
    index("holding_broker_connection_id_idx").on(table.brokerConnectionId),
    index("holding_user_broker_idx").on(table.userId, table.broker),
  ],
);

export const holdingRelations = relations(holding, ({ one }) => ({
  user: one(user, {
    fields: [holding.userId],
    references: [user.id],
  }),
  brokerConnection: one(brokerConnection, {
    fields: [holding.brokerConnectionId],
    references: [brokerConnection.id],
  }),
}));
