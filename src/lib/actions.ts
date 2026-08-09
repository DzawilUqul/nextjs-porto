"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import {
  createSessionToken,
  SESSION_COOKIE,
  SESSION_TTL_SECONDS,
  isAuthConfigured,
} from "@/lib/session";
import { getSession } from "@/lib/auth";
import { writeContentSection } from "@/lib/supabase";
import { invalidateContentCache, getAllContentKeys } from "@/lib/content";

// ── Auth ────────────────────────────────────────────────────

export type LoginState = { error?: string } | null;

export async function loginAction(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  if (!isAuthConfigured()) {
    return {
      error:
        "Admin is not configured. Add ADMIN_PASSWORD and ADMIN_SESSION_SECRET to your environment.",
    };
  }

  const password = String(formData.get("password") ?? "");
  const expected = process.env.ADMIN_PASSWORD as string;

  if (password !== expected) {
    return { error: "Invalid password. Please try again." };
  }

  const token = await createSessionToken();
  cookies().set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });

  return {};
}

export async function logoutAction(): Promise<void> {
  cookies().delete(SESSION_COOKIE);
}

// ── Content ────────────────────────────────────────────────

export async function saveSectionAction(
  key: string,
  data: unknown
): Promise<{ ok: boolean; error?: string }> {
  const session = await getSession();
  if (!session) return { ok: false, error: "Unauthorized — please log in again." };

  const validKeys = getAllContentKeys();
  if (!validKeys.includes(key)) {
    return { ok: false, error: `Unknown section key "${key}".` };
  }

  try {
    await writeContentSection(key, data);
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to save section.",
    };
  }

  invalidateContentCache();
  revalidatePath("/", "layout");
  return { ok: true };
}