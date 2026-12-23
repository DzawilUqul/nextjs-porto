import Link from "next/link";
import { KnitChip } from "@/components/knit/Knit";
import { motifFor } from "@/lib/motifs";
import { inCategory, usesTool, worksHref } from "@/lib/works";
import type { Project, Service, Skill } from "@/types";

interface ServicesProps {
  services: Service[];
  skills: Skill[];
  projects: Project[];
}

const plural = (n: number) => `${n} project${n === 1 ? "" : "s"}`;

/** What I do, with every claim linked to the projects that back it up. */
export default function Services({ services, skills, projects }: ServicesProps) {
  const tools = skills
    .map((skill) => ({ name: skill.name, count: projects.filter((p) => usesTool(p, skill.name)).length }))
    .sort((a, b) => b.count - a.count);

  return (
    <section aria-labelledby="services-title" className="border-y bg-wash py-16 lg:py-24">
      <div className="container">
        <h2 id="services-title" className="title">
          What I do
        </h2>

        <ul className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {services.map((service) => {
            const count = service.category
              ? projects.filter((p) => inCategory(p, service.category as string)).length
              : 0;
            return (
              <li key={service.title} className="flex gap-5">
                <KnitChip motif={motifFor(service.category)} className="mt-1 h-14 w-[5.25rem]" />
                <div>
                  <h3 className="heading">{service.title}</h3>
                  <p className="mt-2 text-soft">{service.description}</p>
                  {count > 0 && (
                    <Link href={worksHref({ category: service.category })} className="link mt-3 inline-block">
                      See {plural(count)}
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        {tools.length > 0 && (
          <div className="mt-14 border-t border-zinc-300 pt-8 lg:grid lg:grid-cols-[16rem_1fr] lg:gap-16">
            <div>
              <h3 className="heading">Tools</h3>
              <p className="mt-2 text-base text-soft">The number shows how many projects here use it.</p>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2 lg:mt-0">
              {tools.map(({ name, count }) => (
                <li key={name}>
                  {count > 0 ? (
                    <Link
                      href={worksHref({ tool: name })}
                      aria-label={`${name}, used in ${plural(count)}`}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-control border border-zinc-300 bg-white px-3.5 font-medium transition-colors hover:border-violet-600 hover:text-violet-700"
                    >
                      {name}
                      <span className="font-display text-lg font-bold leading-none text-violet-700">{count}</span>
                    </Link>
                  ) : (
                    <span className="inline-flex min-h-[40px] items-center px-3.5 font-medium text-soft">{name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
