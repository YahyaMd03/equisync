import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { GoogleSignInButton } from "@/components/google-sign-in-button";

export default async function LoginPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="relative flex min-h-full flex-col items-center justify-center px-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(143,245,255,0.08),transparent_55%)]"
      />
      <div className="relative w-full max-w-md space-y-8 text-center">
        <div className="space-y-3">
          <Link
            href="/"
            className="inline-block font-heading text-3xl font-bold tracking-tighter text-[#8ff5ff]"
          >
            EquiSynth
          </Link>
          <h1 className="font-heading text-2xl font-bold tracking-tight text-eq-secondary">
            Sign in to continue
          </h1>
          <p className="text-sm text-eq-secondary/70">
            Use your Google account to access your dashboard.
          </p>
        </div>
        <GoogleSignInButton />
        <Link
          href="/"
          className="inline-block text-sm text-eq-secondary/60 transition-colors hover:text-[#8ff5ff]"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
