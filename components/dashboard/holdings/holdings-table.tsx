import type { HoldingPublic } from "@/lib/holdings/types";

type HoldingsTableProps = {
  holdings: HoldingPublic[];
};

function formatInr(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value);
}

function formatQty(quantity: number, t1Quantity: number): string {
  const total = quantity + t1Quantity;
  if (t1Quantity > 0) {
    return `${total} (${t1Quantity} T1)`;
  }
  return String(total);
}

function pnlClass(pnl: number): string {
  if (pnl > 0) return "text-emerald-300";
  if (pnl < 0) return "text-red-300";
  return "text-eq-secondary/70";
}

export function HoldingsTable({ holdings }: HoldingsTableProps) {
  const totalValue = holdings.reduce(
    (sum, row) => sum + row.lastPrice * (row.quantity + row.t1Quantity),
    0,
  );
  const totalPnl = holdings.reduce((sum, row) => sum + row.pnl, 0);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-eq-outline-variant/40 bg-eq-surface-container-low px-4 py-3">
          <p className="text-xs font-heading uppercase tracking-wide text-eq-secondary/50">
            Market value
          </p>
          <p className="mt-1 font-heading text-xl font-bold text-eq-secondary">
            {formatInr(totalValue)}
          </p>
        </div>
        <div className="rounded-xl border border-eq-outline-variant/40 bg-eq-surface-container-low px-4 py-3">
          <p className="text-xs font-heading uppercase tracking-wide text-eq-secondary/50">
            Total P&amp;L
          </p>
          <p
            className={`mt-1 font-heading text-xl font-bold ${pnlClass(totalPnl)}`}
          >
            {formatInr(totalPnl)}
          </p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-eq-outline-variant/40">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-eq-surface-container-low text-eq-secondary/60">
            <tr>
              <th className="px-4 py-3 font-heading font-medium">Symbol</th>
              <th className="px-4 py-3 font-heading font-medium">Qty</th>
              <th className="px-4 py-3 font-heading font-medium">Avg</th>
              <th className="px-4 py-3 font-heading font-medium">LTP</th>
              <th className="px-4 py-3 font-heading font-medium">P&amp;L</th>
              <th className="px-4 py-3 font-heading font-medium">Day</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map((row) => (
              <tr
                key={row.id}
                className="border-t border-eq-outline-variant/30 text-eq-secondary"
              >
                <td className="px-4 py-3">
                  <div className="font-heading font-bold">{row.tradingsymbol}</div>
                  <div className="text-xs text-eq-secondary/50">
                    {row.exchange}
                    {row.product ? ` · ${row.product}` : ""}
                  </div>
                </td>
                <td className="px-4 py-3 tabular-nums">
                  {formatQty(row.quantity, row.t1Quantity)}
                </td>
                <td className="px-4 py-3 tabular-nums">
                  {formatInr(row.averagePrice)}
                </td>
                <td className="px-4 py-3 tabular-nums">
                  {formatInr(row.lastPrice)}
                </td>
                <td className={`px-4 py-3 tabular-nums ${pnlClass(row.pnl)}`}>
                  {formatInr(row.pnl)}
                </td>
                <td
                  className={`px-4 py-3 tabular-nums ${pnlClass(row.dayChange)}`}
                >
                  {row.dayChangePercentage.toFixed(2)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
