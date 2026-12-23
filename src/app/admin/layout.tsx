import type { Metadata } from "next";
import AdminNav, { type NavGroup } from "@/components/admin/AdminNav";
import { getSession } from "@/lib/auth";
import { schemaList, type SectionSchema } from "@/lib/schemas";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

const MENUS: SectionSchema["menu"][] = ["Collections", "Home page", "Site"];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // The sign-in page has no menu around it.
  if (!(await getSession())) return <>{children}</>;

  const groups: NavGroup[] = MENUS.map((name) => ({
    name,
    items: schemaList.filter((s) => s.menu === name).map(({ key, title }) => ({ key, title })),
  }));

  return (
    <div className="min-h-screen lg:pl-64">
      <AdminNav groups={groups} />
      <main className="mx-auto max-w-5xl px-5 py-8 md:px-8 lg:py-10">{children}</main>
    </div>
  );
}
