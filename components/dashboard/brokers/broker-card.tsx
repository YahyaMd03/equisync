import { Badge } from "@/components/ui/badge";
import type { SupportedBroker } from "@/lib/brokers/catalog";

type BrokerCardProps = {
  broker: SupportedBroker;
};

export function BrokerCard({ broker }: BrokerCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-eq-outline-variant/40 bg-eq-surface-container-low p-5">
      <div className="flex items-start justify-between gap-3">
        <div
          className="flex size-12 items-center justify-center rounded-lg border border-eq-outline-variant/40 bg-eq-surface-container-high font-heading text-sm font-bold tracking-tight text-[#8ff5ff]"
          aria-hidden
        >
          {broker.name.slice(0, 2).toUpperCase()}
        </div>
        {broker.availability === "coming_soon" ? (
          <Badge
            variant="outline"
            className="border-[#8ff5ff]/30 text-[#8ff5ff]"
          >
            Coming Soon
          </Badge>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <h3 className="font-heading text-base font-bold text-eq-secondary">
          {broker.name}
        </h3>
        <p className="text-sm leading-relaxed text-eq-secondary/60">
          {broker.description}
        </p>
      </div>
    </div>
  );
}
