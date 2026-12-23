import { Suspense } from "react";
import type { Metadata } from "next";
import WorksExplorer from "@/components/projects/WorksExplorer";
import WorksList from "@/components/projects/WorksList";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Works",
  description: "Every project, searchable by tool, client and kind of work.",
};

export default async function WorksPage() {
  const projects = await getProjects();
  return (
    <div className="container py-12 lg:py-16">
      <h1 className="title lg:text-[4.75rem]">Works</h1>
      <p className="mb-10 mt-4 max-w-prose text-xl leading-relaxed text-soft">
        Production systems, research and experiments. The knitted pattern on each cover shows what kind of work it is.
      </p>
      <Suspense fallback={<WorksList projects={projects} />}>
        <WorksExplorer projects={projects} />
      </Suspense>
    </div>
  );
}
