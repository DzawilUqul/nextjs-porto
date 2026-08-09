// ============================================================
// Server-side auth helpers (Node runtime only).
// Session verification for Edge lives in `src/lib/session.ts`.
// ============================================================

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  SESSION_COOKIE,
  verifySessionToken,
  isAuthConfigured,
} from "@/lib/session";

export type AdminSession = { role: "admin" };

/** Returns the session if the visitor is an authenticated admin, else null. */
export async function getSession(): Promise<AdminSession | null> {
  const token = cookies().get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const valid = await verifySessionToken(token);
  return valid ? { role: "admin" } : null;
}

/** Redirects to the login page when the visitor is not authenticated. */
export async function requireAdmin(): Promise<AdminSession> {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return session;
}

export { isAuthConfigured };