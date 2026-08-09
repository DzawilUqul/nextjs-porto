import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { schemas, isValidAdminSection } from "@/lib/schemas";
import { readContentSection } from "@/lib/supabase";
import { contentDefaults } from "@/lib/defaults";
import { projectsData, educationData, experienceData, certificationData } from "@/data";
import SectionEditor from "@/components/admin/SectionEditor";

export const dynamic = "force-dynamic";

const collectionFallbacks: Record<string, unknown> = {
  projects: projectsData,
  educations: educationData,
  experiences: experienceData,
  certifications: certificationData,
};

export default async function AdminSectionPage({
  params,
}: {
  params: { section: string };
}) {
  await requireAdmin();

  const { section } = params;
  if (!isValidAdminSection(section)) notFound();

  const schema = schemas[section];
  const fallback = schema.collection
    ? (collectionFallbacks[section] ?? [])
    : (contentDefaults[section] ?? {});
  const base = (await readContentSection<unknown>(section)) ?? fallback;

  return <SectionEditor section={section} data={base} />;
}