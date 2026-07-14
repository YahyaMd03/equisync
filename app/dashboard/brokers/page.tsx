import { ConnectBrokerDialog } from "@/components/dashboard/brokers/connect-broker-dialog";
import { BrokersEmptyState } from "@/components/dashboard/brokers/empty-state";

export default function BrokersPage() {
  return (
    <main className="px-6 py-10 md:px-10">
      <div className="mx-auto max-w-3xl space-y-8">
        <section className="space-y-3">
          <h1 className="font-heading text-3xl font-bold tracking-tight text-eq-secondary">
            Broker Connections
          </h1>
          <p className="max-w-xl text-eq-secondary/70">
            Link your brokerage accounts to EquiSynth. Connected brokers will
            power portfolio sync and trading actions.
          </p>
        </section>

        <BrokersEmptyState action={<ConnectBrokerDialog />} />
      </div>
    </main>
  );
}
