import { headers } from "next/headers";
import { ConnectBrokerDialog } from "@/components/dashboard/brokers/connect-broker-dialog";
import { ConnectionsList } from "@/components/dashboard/brokers/connections-list";
import { BrokersEmptyState } from "@/components/dashboard/brokers/empty-state";
import { auth } from "@/lib/auth";
import { listPublicConnectionsForUser } from "@/lib/brokers/services/connect-zerodha";

type BrokersPageProps = {
  searchParams: Promise<{ connected?: string; error?: string }>;
};

export default async function BrokersPage({ searchParams }: BrokersPageProps) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // Layout already guards auth; this keeps the page type-safe for userId.
  if (!session) {
    return null;
  }

  const params = await searchParams;
  const connections = await listPublicConnectionsForUser(session.user.id);
  const hasConnections = connections.length > 0;

  return (
    <main className="px-6 py-10 md:px-10">
      <div className="mx-auto max-w-3xl space-y-8">
        <section className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            <h1 className="font-heading text-3xl font-bold tracking-tight text-eq-secondary">
              Broker Connections
            </h1>
            <p className="max-w-xl text-eq-secondary/70">
              Link your brokerage accounts to EquiSynth. Connected brokers will
              power portfolio sync and trading actions.
            </p>
          </div>
          {hasConnections ? <ConnectBrokerDialog /> : null}
        </section>

        {params.connected === "zerodha" ? (
          <p
            role="status"
            className="rounded-lg border border-eq-primary/30 bg-eq-primary/10 px-4 py-3 text-sm text-eq-primary"
          >
            Zerodha connected successfully.
          </p>
        ) : null}

        {params.error ? (
          <p
            role="alert"
            className="rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300"
          >
            {params.error}
          </p>
        ) : null}

        {hasConnections ? (
          <ConnectionsList connections={connections} />
        ) : (
          <BrokersEmptyState action={<ConnectBrokerDialog />} />
        )}
      </div>
    </main>
  );
}
