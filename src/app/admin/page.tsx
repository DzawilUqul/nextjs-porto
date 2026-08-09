import Link from "next/link";
import { FiArrowRight, FiList } from "react-icons/fi";
import { requireAdmin } from "@/lib/auth";
import { schemas } from "@/lib/schemas";
import { readContentSection } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const collectionKeys = ["projects", "educations", "experiences", "certifications"] as const;

export default async function AdminDashboard() {
  await requireAdmin();

  const counts = new Map<string, number>();
  for (const key of collectionKeys) {
    const data = await readContentSection<unknown[]>(key);
    counts.set(key, data?.length ?? 0);
  }

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">
          Pick a section to edit. Changes go live on the public site immediately after saving.
        </p>
      </header>

      {/* Single-content sections */}
      <section>
        <h2 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
          Page sections
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {["hero", "about", "services", "stats", "skills", "certificates", "contact", "site"]
            .map((key) => schemas[key])
            .map((schema) => (
              <Link
                key={schema.key}
                href={`/admin/${schema.key}`}
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-card"
              >
                <div>
                  <p className="font-semibold text-foreground">{schema.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500 line-clamp-2">{schema.description}</p>
                </div>
                <FiArrowRight className="ml-3 shrink-0 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-violet-600" />
              </Link>
            ))}
        </div>
      </section>

      {/* Collections */}
      <section>
        <h2 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
          <FiList /> Collections
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {collectionKeys.map((key) => {
            const schema = schemas[key];
            const count = counts.get(key) ?? 0;
            return (
              <Link
                key={key}
                href={`/admin/${key}`}
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-card"
              >
                <div>
                  <p className="text-sm font-semibold text-foreground">{schema.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {count} item{count === 1 ? "" : "s"}
                  </p>
                </div>
                <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700">
                  {count}
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}