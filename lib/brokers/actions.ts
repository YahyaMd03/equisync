"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { disconnectBrokerConnection } from "@/lib/brokers/services/disconnect-broker";

export type DisconnectBrokerResult =
  | { ok: true }
  | { ok: false; error: string };

export async function disconnectBrokerAction(
  connectionId: string,
): Promise<DisconnectBrokerResult> {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return { ok: false, error: "You must be signed in." };
  }

  if (!connectionId) {
    return { ok: false, error: "Missing connection id." };
  }

  try {
    const removed = await disconnectBrokerConnection({
      userId: session.user.id,
      connectionId,
    });

    if (!removed) {
      return { ok: false, error: "Connection not found." };
    }

    revalidatePath("/dashboard/brokers");
    return { ok: true };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to disconnect broker";
    return { ok: false, error: message };
  }
}
