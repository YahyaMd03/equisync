import { Briefcase } from "lucide-react";
import type { ReactNode } from "react";

type HoldingsEmptyStateProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export function HoldingsEmptyState({
  title,
  description,
  action,
}: HoldingsEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-eq-outline-variant/50 bg-eq-surface-container-low/50 px-6 py-16 text-center">
      <div className="mb-4 flex size-12 items-center justify-center rounded-full border border-eq-primary/20 bg-eq-primary/10">
        <Briefcase className="size-5 text-eq-primary" />
      </div>
      <h2 className="font-heading text-lg font-bold text-eq-secondary">
        {title}
      </h2>
      <p className="mt-2 max-w-sm text-sm text-eq-secondary/60">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
