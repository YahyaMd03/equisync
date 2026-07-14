import Link from "next/link";
import { headers } from "next/headers";
import { HoldingsEmptyState } from "@/components/dashboard/holdings/empty-state";
import { HoldingsTable } from "@/components/dashboard/holdings/holdings-table";
import { SyncHoldingsButton } from "@/components/dashboard/holdings/sync-button";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { drizzleBrokerConnectionRepository } from "@/lib/brokers/drizzle-repository";
import { listPublicHoldingsForUser } from "@/lib/holdings/services/sync-holdings";

function formatSyncedAt(value: Date | string | null): string | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default async function HoldingsPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return null;
  }

  const [holdings, zerodhaConnections] = await Promise.all([
    listPublicHoldingsForUser(session.user.id),
    drizzleBrokerConnectionRepository.listByUserAndBroker(
      session.user.id,
      "zerodha",
    ),
  ]);

  const activeConnection = zerodhaConnections.find(
    (row) => row.status === "connected" || row.status === "expired",
  );
  const hasConnection = Boolean(activeConnection);
  const isExpired =
    activeConnection?.status === "expired" ||
    (activeConnection?.tokenExpiresAt !== null &&
      activeConnection?.tokenExpiresAt !== undefined &&
      activeConnection.tokenExpiresAt.getTime() < Date.now());

  const lastSyncedAt =
    holdings.length > 0
      ? formatSyncedAt(
          holdings.reduce(
            (latest, row) =>
              row.syncedAt > latest ? row.syncedAt : latest,
            holdings[0].syncedAt,
          ),
        )
      : null;

  return (
    <main className="px-6 py-10 md:px-10">
      <div className="mx-auto max-w-5xl space-y-8">
        <section className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            <h1 className="font-heading text-3xl font-bold tracking-tight text-eq-secondary">
              Holdings
            </h1>
            <p className="max-w-xl text-eq-secondary/70">
              Equity holdings synced from your connected Zerodha account.
            </p>
            {lastSyncedAt ? (
              <p className="text-xs text-eq-secondary/50">
                Last synced {lastSyncedAt}
              </p>
            ) : null}
          </div>
          {hasConnection && !isExpired ? <SyncHoldingsButton /> : null}
        </section>

        {isExpired ? (
          <div
            role="alert"
            className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-200"
          >
            Your Zerodha session has expired.{" "}
            <Link
              href="/dashboard/brokers"
              className="font-heading font-bold underline underline-offset-2"
            >
              Reconnect
            </Link>{" "}
            to sync holdings again.
          </div>
        ) : null}

        {!hasConnection ? (
          <HoldingsEmptyState
            title="Connect a broker first"
            description="Link Zerodha under Broker Connections, then sync to pull your equity holdings."
            action={
              <Button
                nativeButton={false}
                render={<Link href="/dashboard/brokers" />}
                className="bg-eq-primary/15 font-heading font-bold text-eq-primary hover:bg-eq-primary/25"
              >
                Broker Connections
              </Button>
            }
          />
        ) : holdings.length === 0 ? (
          <HoldingsEmptyState
            title="No holdings yet"
            description={
              isExpired
                ? "Reconnect Zerodha, then sync to load your portfolio."
                : "Sync from Zerodha to load equity holdings into EquiSynth."
            }
            action={
              isExpired ? (
                <Button
                  nativeButton={false}
                  render={<Link href="/dashboard/brokers" />}
                  className="bg-eq-primary/15 font-heading font-bold text-eq-primary hover:bg-eq-primary/25"
                >
                  Reconnect Zerodha
                </Button>
              ) : (
                <SyncHoldingsButton />
              )
            }
          />
        ) : (
          <HoldingsTable holdings={holdings} />
        )}
      </div>
    </main>
  );
}
