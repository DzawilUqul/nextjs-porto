/**
 * Seed script — pushes the embedded defaults + current data files
 * into Supabase as keyed JSON documents.
 *
 * Usage: npm run seed
 * Requires SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env
 *
 * Prerequisite SQL (run once in the Supabase SQL editor):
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

import {
  defaultSite,
  defaultHero,
  defaultAbout,
  defaultServices,
  defaultStats,
  defaultSkills,
  defaultCertificates,
  defaultContact,
} from "../src/lib/defaults";
import { projectsData } from "../src/data/projects";
import { educationData, experienceData } from "../src/data/journey";
import { certificationData } from "../src/data/certifications";
import {
  isSupabaseConfigured,
  writeContentSection,
  readContentSection,
} from "../src/lib/supabase";

const records: Record<string, unknown> = {
  site: defaultSite,
  hero: defaultHero,
  about: defaultAbout,
  services: defaultServices,
  stats: defaultStats,
  skills: defaultSkills,
  certificates: defaultCertificates,
  contact: defaultContact,
  projects: projectsData,
  educations: educationData,
  experiences: experienceData,
  certifications: certificationData,
};

async function main(): Promise<void> {
  if (!isSupabaseConfigured()) {
    console.error("✗ SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are not set.");
    console.error("  Create a .env.local from .env.example first.");
    process.exit(1);
  }

  console.log("Seeding content into Supabase …\n");

  let updated = 0;
  let skipped = 0;
  let failed = 0;

  for (const [key, data] of Object.entries(records)) {
    try {
      const existing = await readContentSection<unknown>(key);
      if (existing !== null) {
console.log(`• ${key.padEnd(14)} — already present, skipped.`);
      skipped++;
        continue;
      }
      await writeContentSection(key, data);
      console.log(`• ${key.padEnd(14)} — uploaded ✓`);
      updated++;
    } catch (err) {
      console.error(`✗ ${key} — ${err instanceof Error ? err.message : err}`);
      failed++;
    }
  }

  console.log(
    `\nDone → ${updated} uploaded, ${skipped} skipped, ${failed} failed.`
  );

  if (failed > 0) process.exitCode = 1;
}

main();