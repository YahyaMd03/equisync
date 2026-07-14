CREATE TABLE "holding" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text NOT NULL,
	"broker_connection_id" uuid NOT NULL,
	"broker" "broker" NOT NULL,
	"tradingsymbol" text NOT NULL,
	"exchange" text NOT NULL,
	"isin" text,
	"instrument_token" integer,
	"product" text,
	"quantity" integer DEFAULT 0 NOT NULL,
	"t1_quantity" integer DEFAULT 0 NOT NULL,
	"average_price" double precision DEFAULT 0 NOT NULL,
	"last_price" double precision DEFAULT 0 NOT NULL,
	"close_price" double precision DEFAULT 0 NOT NULL,
	"pnl" double precision DEFAULT 0 NOT NULL,
	"day_change" double precision DEFAULT 0 NOT NULL,
	"day_change_percentage" double precision DEFAULT 0 NOT NULL,
	"raw" jsonb DEFAULT '{}'::jsonb,
	"synced_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "holding" ADD CONSTRAINT "holding_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "holding" ADD CONSTRAINT "holding_broker_connection_id_broker_connection_id_fk" FOREIGN KEY ("broker_connection_id") REFERENCES "public"."broker_connection"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "holding_connection_exchange_symbol_uidx" ON "holding" USING btree ("broker_connection_id","exchange","tradingsymbol");--> statement-breakpoint
CREATE INDEX "holding_user_id_idx" ON "holding" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "holding_broker_connection_id_idx" ON "holding" USING btree ("broker_connection_id");--> statement-breakpoint
CREATE INDEX "holding_user_broker_idx" ON "holding" USING btree ("user_id","broker");