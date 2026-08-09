"use client";

import { useTransition } from "react";
import { logoutAction } from "@/lib/actions";
import { FiLogOut } from "react-icons/fi";

export default function LogoutButton() {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      onClick={() => startTransition(() => logoutAction())}
      disabled={isPending}
      className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
    >
      <FiLogOut />
      {isPending ? "Signing out…" : "Sign out"}
    </button>
  );
}