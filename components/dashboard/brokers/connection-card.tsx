"use client";

import { useTransition } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { disconnectBrokerAction } from "@/lib/brokers/actions";
import type { BrokerConnectionPublic } from "@/lib/brokers/types";

const BROKER_LABELS: Record<BrokerConnectionPublic["broker"], string> = {
  zerodha: "Zerodha",
  dhan: "Dhan",
};

type ConnectionCardProps = {
  connection: BrokerConnectionPublic;
};

function statusLabel(status: BrokerConnectionPublic["status"]): string {
  switch (status) {
    case "connected":
      return "Connected";
    case "expired":
      return "Expired";
    case "error":
      return "Error";
    case "pending":
      return "Pending";
    case "disconnected":
      return "Disconnected";
    case "revoked":
      return "Revoked";
    default:
      return status;
  }
}

function expiresAtMs(
  value: BrokerConnectionPublic["tokenExpiresAt"] | string,
): number | null {
  if (!value) return null;
  const ms = value instanceof Date ? value.getTime() : new Date(value).getTime();
  return Number.isNaN(ms) ? null : ms;
}

export function ConnectionCard({ connection }: ConnectionCardProps) {
  const [isPending, startTransition] = useTransition();
  const label = BROKER_LABELS[connection.broker];
  const expiryMs = expiresAtMs(connection.tokenExpiresAt);
  const isExpired =
    connection.status === "expired" ||
    (expiryMs !== null && expiryMs < Date.now());

  function handleDisconnect() {
    startTransition(async () => {
      const result = await disconnectBrokerAction(connection.id);
      if (!result.ok) {
        window.alert(result.error);
      }
    });
  }

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-eq-outline-variant/40 bg-eq-surface-container-low p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4">
        <div
          className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-eq-outline-variant/40 bg-eq-surface-container-high font-heading text-sm font-bold tracking-tight text-eq-primary"
          aria-hidden
        >
          {label.slice(0, 2).toUpperCase()}
        </div>
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-heading text-base font-bold text-eq-secondary">
              {connection.displayName ?? label}
            </h3>
            <Badge
              variant="outline"
              className={
                isExpired
                  ? "border-amber-400/40 text-amber-300"
                  : "border-eq-primary/30 text-eq-primary"
              }
            >
              {isExpired ? "Expired" : statusLabel(connection.status)}
            </Badge>
          </div>
          <p className="text-sm text-eq-secondary/60">
            {label} · Account {connection.brokerAccountId}
          </p>
          {isExpired ? (
            <p className="text-xs text-amber-300/80">
              Reconnect to refresh your daily Zerodha session.
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap gap-2">
        {isExpired && connection.broker === "zerodha" ? (
          <Button
            nativeButton={false}
            render={
              <a href="/api/brokers/zerodha/oauth/start" />
            }
            className="bg-eq-primary/15 font-heading font-bold text-eq-primary hover:bg-eq-primary/25"
          >
            Reconnect
          </Button>
        ) : null}
        <Button
          variant="outline"
          disabled={isPending}
          onClick={handleDisconnect}
          className="border-eq-outline-variant/50 font-heading text-eq-secondary/80 hover:bg-eq-surface-container-high"
        >
          {isPending ? "Disconnecting…" : "Disconnect"}
        </Button>
      </div>
    </div>
  );
}
