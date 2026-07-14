"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { syncHoldingsAction } from "@/lib/holdings/actions";

type SyncHoldingsButtonProps = {
  disabled?: boolean;
};

export function SyncHoldingsButton({ disabled }: SyncHoldingsButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleSync() {
    startTransition(async () => {
      const result = await syncHoldingsAction();
      if (!result.ok) {
        if (result.code === "EXPIRED" || result.code === "NO_CONNECTION") {
          router.push(
            `/dashboard/brokers?error=${encodeURIComponent(result.error)}`,
          );
          return;
        }
        window.alert(result.error);
        return;
      }
      router.refresh();
    });
  }

  return (
    <Button
      disabled={disabled || isPending}
      onClick={handleSync}
      className="bg-eq-primary/15 font-heading font-bold text-eq-primary hover:bg-eq-primary/25"
    >
      <RefreshCw
        className={`size-4 ${isPending ? "animate-spin" : ""}`}
        aria-hidden
      />
      {isPending ? "Syncing…" : "Sync Holdings"}
    </Button>
  );
}
