import Works from "@/components/Works/Works";
import { getProjects } from "@/lib/content";
import SectionHeading from "@/components/ui/SectionHeading";

export const dynamic = "force-dynamic";

export default async function WorksPage() {
  const projects = await getProjects();

  return (
    <div className="pt-28 pb-24 min-h-screen">
      <div className="container mx-auto">
        <SectionHeading
          kicker="Portfolio"
          title="All works"
          description="Every project I've shipped — computer vision, NLP, data science, and AI automation."
          align="center"
        />
        <Works projects={projects} />
      </div>
    </div>
  );
}