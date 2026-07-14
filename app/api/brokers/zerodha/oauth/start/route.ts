import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import {
  createOAuthState,
  getZerodhaLoginUrl,
} from "@/lib/brokers/zerodha/client";

const STATE_COOKIE = "zerodha_oauth_state";
const STATE_MAX_AGE_SECONDS = 60 * 10; // 10 minutes

function appBaseUrl(): string {
  return process.env.BETTER_AUTH_URL ?? "http://localhost:3000";
}

export async function GET() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.redirect(new URL("/login", appBaseUrl()));
  }

  try {
    const state = createOAuthState(session.user.id);
    const loginUrl = getZerodhaLoginUrl();

    const response = NextResponse.redirect(loginUrl);
    response.cookies.set(STATE_COOKIE, state, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: STATE_MAX_AGE_SECONDS,
    });

    return response;
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to start Zerodha OAuth";
    return NextResponse.redirect(
      new URL(
        `/dashboard/brokers?error=${encodeURIComponent(message)}`,
        appBaseUrl(),
      ),
    );
  }
}
