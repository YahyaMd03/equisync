import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { SignOutButton } from "@/components/sign-out-button";

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const { user } = session;

  return (
    <main className="min-h-full px-6 py-16">
      <div className="mx-auto max-w-3xl space-y-10">
        <header className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="font-heading text-2xl font-bold tracking-tighter text-[#8ff5ff]"
          >
            EquiSynth
          </Link>
          <SignOutButton />
        </header>

        <section className="space-y-4">
          <h1 className="font-heading text-3xl font-bold tracking-tight text-eq-secondary">
            Dashboard
          </h1>
          <p className="text-eq-secondary/70">
            You are signed in. This is a protected placeholder for your
            workspace.
          </p>
        </section>

        <section className="space-y-2 border-t border-eq-outline-variant/40 pt-8">
          <p className="font-heading text-sm font-bold uppercase tracking-wide text-[#8ff5ff]/80">
            Account
          </p>
          <p className="text-lg text-eq-secondary">{user.name}</p>
          <p className="text-sm text-eq-secondary/60">{user.email}</p>
        </section>
      </div>
    </main>
  );
}
