"use server";

import { cookies } from "next/headers";
import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import {
  createSessionToken,
  SESSION_COOKIE,
  SESSION_TTL_SECONDS,
  isAuthConfigured,
} from "@/lib/session";
import { getSession } from "@/lib/auth";
import { CONTENT_TAG, writeContentSection } from "@/lib/supabase";
import { schemas } from "@/lib/schemas";
import { cleanSection, validateSection } from "@/lib/validate";

// ── Auth ────────────────────────────────────────────────────

export type LoginState = { error?: string } | null;

export async function loginAction(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  if (!isAuthConfigured()) {
    return {
      error: "Sign-in is not set up. Add ADMIN_PASSWORD and ADMIN_SESSION_SECRET to the environment, then restart.",
    };
  }

  const password = String(formData.get("password") ?? "");
  const expected = process.env.ADMIN_PASSWORD as string;

  if (password !== expected) {
    return { error: "That password is not correct." };
  }

  const token = await createSessionToken();
  cookies().set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });

  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  cookies().delete(SESSION_COOKIE);
  redirect("/admin/login");
}

// ── Content ────────────────────────────────────────────────

export async function saveSectionAction(
  key: string,
  data: unknown
): Promise<{ ok: boolean; error?: string }> {
  const session = await getSession();
  if (!session) return { ok: false, error: "Your session has ended. Sign in again in another tab, then save." };

  const schema = Object.prototype.hasOwnProperty.call(schemas, key) ? schemas[key] : undefined;
  if (!schema) return { ok: false, error: `There is no section called "${key}".` };

  const problems = validateSection(schema, data);
  if (problems.length > 0) return { ok: false, error: problems[0].message };

  try {
    await writeContentSection(key, cleanSection(schema, data));
  } catch (err) {
    console.error(err);
    return { ok: false, error: "Storage did not answer. Your text is still here, so try again in a moment." };
  }

  revalidateTag(CONTENT_TAG);
  revalidatePath("/", "layout");
  return { ok: true };
}