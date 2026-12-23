"use client";

import Link from "next/link";
import { useFormState, useFormStatus } from "react-dom";
import { KnitPanel } from "@/components/knit/Knit";
import { loginAction, type LoginState } from "@/lib/actions";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn btn-primary w-full">
      {pending ? "Signing in…" : "Sign in"}
    </button>
  );
}

export default function LoginPage() {
  const [state, formAction] = useFormState<LoginState, FormData>(loginAction, null);

  return (
    <div className="grid min-h-screen lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <main className="flex flex-col justify-center px-5 py-12 md:px-16">
        <div className="mx-auto w-full max-w-sm">
          <h1 className="title">Sign in to edit the site</h1>
          <form action={formAction} className="mt-8 space-y-5">
            <div>
              <label htmlFor="password" className="field-label">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                autoComplete="current-password"
                required
                autoFocus
                aria-invalid={state?.error ? true : undefined}
                aria-describedby={state?.error ? "login-error" : undefined}
                className="field"
              />
              {state?.error && (
                <p id="login-error" role="alert" className="mt-2 text-[15px] font-medium text-red-700">
                  {state.error}
                </p>
              )}
            </div>
            <SubmitButton />
          </form>
          <Link href="/" className="link mt-6 inline-block">
            Back to the site
          </Link>
        </div>
      </main>
      <div className="relative hidden overflow-hidden lg:block">
        <div className="absolute inset-0">
          <KnitPanel />
        </div>
      </div>
    </div>
  );
}
