"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export function SignOutButton() {
  const router = useRouter();

  async function handleSignOut() {
    await authClient.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      className="rounded-md border border-[#8ff5ff]/20 bg-[#8ff5ff]/10 px-5 py-2 font-heading text-sm font-bold text-[#8ff5ff] transition-all hover:bg-[#8ff5ff]/20"
    >
      Sign out
    </button>
  );
}
