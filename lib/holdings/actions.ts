"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import {
  BrokerCredentialsError,
  syncHoldingsForUser,
} from "@/lib/holdings/services/sync-holdings";

export type SyncHoldingsActionResult =
  | { ok: true; count: number; syncedAt: string }
  | { ok: false; error: string; code?: string };

export async function syncHoldingsAction(): Promise<SyncHoldingsActionResult> {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return { ok: false, error: "You must be signed in." };
  }

  try {
    const result = await syncHoldingsForUser(session.user.id);
    revalidatePath("/dashboard/holdings");
    return {
      ok: true,
      count: result.holdings.length,
      syncedAt: result.syncedAt.toISOString(),
    };
  } catch (error) {
    if (error instanceof BrokerCredentialsError) {
      return { ok: false, error: error.message, code: error.code };
    }
    const message =
      error instanceof Error ? error.message : "Failed to sync holdings";
    return { ok: false, error: message };
  }
}
