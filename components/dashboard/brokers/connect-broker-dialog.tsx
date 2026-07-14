"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { SUPPORTED_BROKERS } from "@/lib/brokers/catalog";
import { BrokerCard } from "./broker-card";

type ConnectBrokerDialogProps = {
  triggerLabel?: string;
};

export function ConnectBrokerDialog({
  triggerLabel = "Connect Broker",
}: ConnectBrokerDialogProps) {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button className="bg-eq-primary/15 font-heading font-bold text-eq-primary hover:bg-eq-primary/25" />
        }
      >
        {triggerLabel}
      </DialogTrigger>
      <DialogContent className="max-w-lg border-eq-outline-variant/40 bg-eq-surface-container text-eq-secondary sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading text-lg font-bold text-eq-secondary">
            Connect a broker
          </DialogTitle>
          <DialogDescription className="text-eq-secondary/60">
            Choose a supported broker to link your trading account. More
            integrations are on the way.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 sm:grid-cols-2">
          {SUPPORTED_BROKERS.map((broker) => (
            <BrokerCard key={broker.id} broker={broker} />
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
