/**
 * Moves the built-in content into Supabase.
 *
 *   npm run seed                     upload sections that do not exist yet
 *   npm run seed -- --fill           list the fields the redesign added that are still empty
 *   npm run seed -- --new            list built-in projects and jobs that Supabase does not have
 *
 * Add --write to --fill or --new to save the result. Values that are already
 * in Supabase never change.
 *
 * Needs SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local.
 *
 * Run this once in the Supabase SQL editor first:
 *
 *   create table if not exists content (
 *     key        text primary key,
 *     data       jsonb not null,
 *     updated_at timestamptz not null default now()
 *   );
 *   alter table content enable row level security;
 *   create policy "service role full access" on content for all
 *     using (auth.role() = 'service_role');
 */
import { config } from "dotenv";
config({ path: ".env.local" });

import { contentDefaults } from "../src/lib/defaults";
import { isSupabaseConfigured, readContentSection, writeContentSection } from "../src/lib/supabase";

type Rec = Record<string, unknown>;

/** What `--fill` may add, and the field that matches an entry to its built-in version. */
const FILL: { section: string; match: string; fields: string[] }[] = [
  { section: "projects", match: "slug", fields: ["summary", "client", "highlights"] },
  { section: "services", match: "title", fields: ["category"] },
];

const isEmpty = (v: unknown) => v === undefined || v === null || v === "" || (Array.isArray(v) && v.length === 0);

async function seed() {
  for (const [key, data] of Object.entries(contentDefaults)) {
    if ((await readContentSection(key)) !== null) {
      console.log(`${key}: already there, not changed`);
      continue;
    }
    await writeContentSection(key, data);
    console.log(`${key}: uploaded`);
  }
}

async function fill(write: boolean) {
  for (const { section, match, fields } of FILL) {
    const stored = await readContentSection<Rec[]>(section);
    if (!Array.isArray(stored)) {
      console.log(`${section}: not in Supabase yet, run "npm run seed" first`);
      continue;
    }
    const builtIn = new Map((contentDefaults[section] as Rec[]).map((e) => [e[match], e]));
    let count = 0;
    const next = stored.map((entry) => {
      const source = builtIn.get(entry[match]);
      const added = fields.filter((f) => source && isEmpty(entry[f]) && !isEmpty(source[f]));
      if (!source || added.length === 0) return entry;
      count++;
      console.log(`${section} / ${entry[match]}: ${added.join(", ")}`);
      return { ...entry, ...Object.fromEntries(added.map((f) => [f, source[f]])) };
    });
    if (count === 0) console.log(`${section}: nothing to add`);
    else if (write) {
      await writeContentSection(section, next);
      console.log(`${section}: ${count} entries updated`);
    }
  }
  if (!write) console.log("\nNothing was changed. Add --write to save this.");
}

async function addNew(write: boolean) {
  for (const section of ["projects", "experiences"]) {
    const stored = await readContentSection<Rec[]>(section);
    if (!Array.isArray(stored)) {
      console.log(`${section}: not in Supabase yet, run "npm run seed" first`);
      continue;
    }
    const known = new Set(stored.map((e) => e.slug));
    const missing = (contentDefaults[section] as Rec[]).filter((e) => !known.has(e.slug));
    missing.forEach((e) => console.log(`${section} / ${e.slug}: ${e.title}`));
    if (missing.length === 0) console.log(`${section}: nothing to add`);
    else if (write) {
      await writeContentSection(section, [...missing, ...stored]);
      console.log(`${section}: ${missing.length} added in front of the ${stored.length} already there`);
    }
  }
  if (!write) console.log("\nNothing was changed. Add --write to save this.");
}

async function main() {
  if (!isSupabaseConfigured()) {
    throw new Error("SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are not set. Copy .env.example to .env.local first.");
  }
  const args = process.argv.slice(2);
  const write = args.includes("--write");
  if (args.includes("--fill")) await fill(write);
  else if (args.includes("--new")) await addNew(write);
  else await seed();
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exitCode = 1;
});
