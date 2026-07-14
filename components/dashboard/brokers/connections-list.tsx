import { ConnectionCard } from "@/components/dashboard/brokers/connection-card";
import type { BrokerConnectionPublic } from "@/lib/brokers/types";

type ConnectionsListProps = {
  connections: BrokerConnectionPublic[];
};

export function ConnectionsList({ connections }: ConnectionsListProps) {
  return (
    <ul className="space-y-3">
      {connections.map((connection) => (
        <li key={connection.id}>
          <ConnectionCard connection={connection} />
        </li>
      ))}
    </ul>
  );
}
