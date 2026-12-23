import Link from "next/link";
import Cover from "@/components/projects/Cover";
import LiveBadge from "@/components/projects/LiveBadge";
import { summaryOf } from "@/lib/works";
import type { Project } from "@/types";

export default function SelectedWork({ projects }: { projects: Project[] }) {
  const [lead, ...rest] = projects.slice(0, 7);
  if (!lead) return null;

  return (
    <section aria-labelledby="work-title" className="py-16 lg:py-24">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2 id="work-title" className="title">
            Selected work
          </h2>
          <Link href="/works" className="link">
            See all {projects.length} projects
          </Link>
        </div>

        <article className="group relative mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-16">
          <Cover project={lead} sizes="(max-width: 1024px) 100vw, 640px" className="aspect-[8/5]" />
          <div className="flex flex-col justify-center">
            <h3 className="font-display text-[2.25rem] font-extrabold leading-[1] lg:text-[2.75rem]">
              <Link
                href={`/works/${lead.slug}`}
                className="after:absolute after:inset-0 group-hover:text-violet-700"
              >
                {lead.title}
              </Link>
            </h3>
            <p className="mt-4 text-lg text-soft">{summaryOf(lead)}</p>
            {lead.highlights && lead.highlights.length > 0 && (
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t pt-6">
                {lead.highlights.slice(0, 4).map((h) => (
                  <div key={h.label} className="flex flex-col-reverse justify-end">
                    <dt className="text-[15px] leading-snug text-soft">{h.label}</dt>
                    <dd className="font-display text-4xl font-extrabold leading-none">{h.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {lead.isLive && (
              <p className="mt-6">
                <LiveBadge />
              </p>
            )}
          </div>
        </article>

        <ul className="mt-14 grid gap-x-16 md:grid-cols-2">
          {rest.map((project) => (
            <li key={project.slug} className="group relative flex gap-5 border-t py-6">
              <Cover project={project} sizes="128px" className="h-20 w-28 shrink-0 sm:h-24 sm:w-32" />
              <div className="min-w-0">
                <h3 className="text-xl font-bold leading-snug">
                  <Link
                    href={`/works/${project.slug}`}
                    className="after:absolute after:inset-0 group-hover:text-violet-700"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-1.5 text-base leading-relaxed text-soft">{summaryOf(project)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
