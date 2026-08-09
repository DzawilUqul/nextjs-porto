"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useFormState, useFormStatus } from "react-dom";
import { loginAction, type LoginState } from "@/lib/actions";
import Logo from "@/components/Logo";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn btn-accent w-full">
      {pending ? "Signing in…" : "Sign in"}
    </button>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [state, formAction] = useFormState<LoginState, FormData>(loginAction, null);

  useEffect(() => {
    if (state && !state.error) {
      router.push("/admin");
      router.refresh();
    }
  }, [state, router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Logo light />
        </div>

        <div className="rounded-2xl bg-white p-7 shadow-2xl">
          <h1 className="text-xl font-bold text-foreground">Admin access</h1>
          <p className="mt-1 text-sm text-slate-500">
            Enter the admin password to manage site content.
          </p>

          <form action={formAction} className="mt-6 space-y-4">
            <div>
              <label htmlFor="password" className="mb-1.5 block text-xs font-semibold text-slate-600">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                required
                autoFocus
                className="input"
                placeholder="••••••••"
              />
            </div>

            {state?.error && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {state.error}
              </p>
            )}

            <SubmitButton />
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Protected area — authorized personnel only.
        </p>
      </div>
    </div>
  );
}