import Link from "next/link";
import { notFound } from "next/navigation";
import SectionEditor from "@/components/admin/SectionEditor";
import { requireAdmin } from "@/lib/auth";
import { contentDefaults } from "@/lib/defaults";
import { isValidAdminSection, schemas } from "@/lib/schemas";
import { isSupabaseConfigured, readContentSection } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function AdminSectionPage({ params }: { params: { section: string } }) {
  await requireAdmin();

  const { section } = params;
  if (!isValidAdminSection(section)) notFound();

  let data: unknown;
  try {
    data = (await readContentSection(section)) ?? contentDefaults[section];
  } catch (err) {
    // Never open the editor on fallback content here: saving it would replace the real content.
    console.error(err);
    return (
      <>
        <h1 className="title">{schemas[section].title}</h1>
        <div role="alert" className="mt-6 rounded-control border border-red-300 bg-red-50 p-5">
          <h2 className="font-bold">This section could not be loaded</h2>
          <p className="mt-1 max-w-prose text-base">
            Editing is off, so your saved content stays safe. Check that your Supabase project is running, then try
            again.
          </p>
        </div>
        <Link href={`/admin/${section}`} className="btn btn-primary mt-6">
          Try again
        </Link>
      </>
    );
  }

  return <SectionEditor key={section} section={section} data={data} canSave={isSupabaseConfigured()} />;
}
