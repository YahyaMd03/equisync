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

export function ConnectBrokerDialog() {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button className="bg-[#8ff5ff]/15 font-heading font-bold text-[#8ff5ff] hover:bg-[#8ff5ff]/25" />
        }
      >
        Connect Broker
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
