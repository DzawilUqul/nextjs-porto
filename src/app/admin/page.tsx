import Link from "next/link";
import assets from "@/data/assets.json";
import { audit } from "@/lib/audit";
import { requireAdmin } from "@/lib/auth";
import { contentDefaults } from "@/lib/defaults";
import { schemaList, schemas } from "@/lib/schemas";
import { isSupabaseConfigured, readContentSection } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function AdminOverview() {
  await requireAdmin();

  const connected = isSupabaseConfigured();
  const failed: string[] = [];
  const content = Object.fromEntries(
    await Promise.all(
      schemaList.map(async ({ key, title }) => {
        try {
          return [key, (await readContentSection(key)) ?? contentDefaults[key]] as const;
        } catch (err) {
          console.error(err);
          failed.push(title);
          return [key, undefined] as const;
        }
      })
    )
  );

  const findings = failed.length === 0 ? audit(content, assets) : [];
  const collections = schemaList.filter((s) => s.article);

  return (
    <>
      <h1 className="title">Overview</h1>

      {!connected ? (
        <div className="mt-6 rounded-control border border-amber-300 bg-amber-50 p-5">
          <h2 className="font-bold">Storage is not connected</h2>
          <p className="mt-1 max-w-prose text-base">
            The site shows its built-in content, and changes here cannot be saved. Add SUPABASE_URL and
            SUPABASE_SERVICE_ROLE_KEY to the environment, then restart.
          </p>
        </div>
      ) : failed.length > 0 ? (
        <div role="alert" className="mt-6 rounded-control border border-red-300 bg-red-50 p-5">
          <h2 className="font-bold">Some content could not be loaded</h2>
          <p className="mt-1 max-w-prose text-base">
            Storage did not answer for: {failed.join(", ")}. Reload the page. If it keeps failing, check that your
            Supabase project is running.
          </p>
        </div>
      ) : (
        <p className="mt-3 text-soft">Storage is connected. Changes appear on the site as soon as you save.</p>
      )}

      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {collections.map((s) => {
          const data = content[s.key];
          return (
            <li key={s.key}>
              <Link
                href={`/admin/${s.key}`}
                className="flex h-full items-baseline justify-between gap-3 rounded-control border border-zinc-300 px-4 py-3.5 font-semibold transition-colors hover:border-violet-600 hover:text-violet-700 lg:flex-col-reverse lg:items-start"
              >
                {s.title}
                <span className="font-display text-4xl font-extrabold leading-none">
                  {Array.isArray(data) ? data.length : "?"}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      {failed.length === 0 && (
        <section aria-labelledby="attention-title" className="mt-12">
          <h2 id="attention-title" className="heading">
            {findings.length > 0 ? "Worth fixing" : "Nothing needs fixing"}
          </h2>
          <p className="mt-1.5 max-w-prose text-soft">
            {findings.length > 0
              ? "The site works, but visitors would notice these."
              : "Every project has a summary, and all pictures and dates look right."}
          </p>
          {findings.length > 0 && (
            <ul className="mt-5 border-b">
              {findings.map((f, i) => (
                <li key={i} className="group relative grid gap-x-8 border-t py-3 hover:bg-wash sm:grid-cols-[1fr_1fr]">
                  <Link
                    href={`/admin/${f.section}${f.index !== undefined ? `?item=${f.index}` : ""}`}
                    className="font-semibold after:absolute after:inset-0 group-hover:text-violet-700"
                  >
                    {f.title}
                    {f.title !== schemas[f.section].title && (
                      <span className="block text-[15px] font-normal text-soft">{schemas[f.section].title}</span>
                    )}
                  </Link>
                  <p className="text-soft">{f.issue}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </>
  );
}
