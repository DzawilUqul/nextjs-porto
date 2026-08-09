import Link from "next/link";
import Logo from "@/components/Logo";
import { getSession } from "@/lib/auth";
import SidebarNav from "@/components/admin/Sidebar";
import LogoutButton from "@/components/admin/LogoutButton";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  // Login page renders without the admin shell.
  if (!session) return <>{children}</>;

  return (
    <div className="flex min-h-screen flex-col lg:flex-row bg-slate-50">
      {/* Sidebar */}
      <aside className="shrink-0 bg-slate-950 px-5 py-6 lg:w-72 lg:min-h-screen lg:sticky lg:top-0">
        <div className="mb-8 flex items-center justify-between">
          <Logo light />
        </div>
        <SidebarNav />
        <div className="mt-8 border-t border-white/10 pt-4 flex flex-col gap-1">
          <Link
            href="/"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            View site →
          </Link>
          <LogoutButton />
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-6 py-10 lg:px-10">{children}</div>
      </main>
    </div>
  );
}