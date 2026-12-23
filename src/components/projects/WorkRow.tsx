import Link from "next/link";
import { summaryOf } from "@/lib/works";
import type { Project } from "@/types";
import Cover from "./Cover";
import LiveBadge from "./LiveBadge";

export default function WorkRow({ project }: { project: Project }) {
  const tools = (project.technologies ?? []).map((t) => t.name);
  return (
    <article className="group relative grid grid-cols-[6rem_1fr] gap-x-5 border-t py-6 sm:grid-cols-[10rem_1fr] sm:gap-x-8 lg:grid-cols-[13rem_minmax(0,1fr)_17rem]">
      <Cover
        project={project}
        sizes="(max-width: 640px) 96px, 208px"
        className="row-span-2 aspect-[4/3] self-start sm:aspect-[8/5] lg:row-span-1"
      />
      <div className="min-w-0">
        <h2 className="text-xl font-bold leading-snug sm:text-2xl sm:leading-snug">
          <Link href={`/works/${project.slug}`} className="after:absolute after:inset-0 group-hover:text-violet-700">
            {project.title}
          </Link>
        </h2>
        <p className="mt-1.5 max-w-prose text-soft">{summaryOf(project)}</p>
      </div>
      <div className="col-start-2 mt-3 space-y-1 text-[15px] leading-snug text-soft lg:col-start-3 lg:mt-1">
        {project.client && <p className="font-semibold text-ink">{project.client}</p>}
        {tools.length > 0 && (
          <p>
            {tools.slice(0, 4).join(", ")}
            {tools.length > 4 && ` and ${tools.length - 4} more`}
          </p>
        )}
        {project.isLive && <LiveBadge />}
        {project.isComingSoon && <p className="font-semibold text-violet-700">In progress</p>}
      </div>
    </article>
  );
}
