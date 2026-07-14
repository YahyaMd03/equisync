"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { SupportedBroker } from "@/lib/brokers/catalog";

type BrokerCardProps = {
  broker: SupportedBroker;
};

export function BrokerCard({ broker }: BrokerCardProps) {
  const isAvailable = broker.availability === "available";

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-eq-outline-variant/40 bg-eq-surface-container-low p-5">
      <div className="flex items-start justify-between gap-3">
        <div
          className="flex size-12 items-center justify-center rounded-lg border border-eq-outline-variant/40 bg-eq-surface-container-high font-heading text-sm font-bold tracking-tight text-eq-primary"
          aria-hidden
        >
          {broker.name.slice(0, 2).toUpperCase()}
        </div>
        {isAvailable ? (
          <Badge
            variant="outline"
            className="border-eq-primary/30 text-eq-primary"
          >
            Available
          </Badge>
        ) : (
          <Badge
            variant="outline"
            className="border-eq-primary/30 text-eq-primary"
          >
            Coming Soon
          </Badge>
        )}
      </div>

      <div className="space-y-1.5">
        <h3 className="font-heading text-base font-bold text-eq-secondary">
          {broker.name}
        </h3>
        <p className="text-sm leading-relaxed text-eq-secondary/60">
          {broker.description}
        </p>
      </div>

      {isAvailable && broker.id === "zerodha" ? (
        <Button
          nativeButton={false}
          render={<a href="/api/brokers/zerodha/oauth/start" />}
          className="mt-auto w-full bg-eq-primary/15 font-heading font-bold text-eq-primary hover:bg-eq-primary/25"
        >
          Connect {broker.name}
        </Button>
      ) : null}
    </div>
  );
}
