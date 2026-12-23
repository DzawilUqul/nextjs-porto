import Link from "next/link";
import { articleHref } from "@/lib/article";
import { byNewest, parsePeriod, thisMonth } from "@/lib/period";
import { cn } from "@/lib/utils";
import type { Education, WorkExperience } from "@/types";

interface TimelineProps {
  experiences: WorkExperience[];
  educations: Education[];
}

const KIND = {
  work: { label: "Work", bar: "bg-violet-600" },
  education: { label: "Education", bar: "bg-sky-600" },
} as const;

/**
 * Work and education on one time axis, so overlapping roles are visible at a
 * glance. Every row also states its period in words, so the bar is never the
 * only way to read it.
 */
export default function Timeline({ experiences, educations }: TimelineProps) {
  const rows = byNewest(
    [
      ...experiences.map((e) => ({
        kind: "work" as const,
        slug: e.slug,
        title: e.title,
        place: e.company,
        period: e.period,
        href: articleHref.experiences(e.slug),
      })),
      ...educations.map((e) => ({
        kind: "education" as const,
        slug: e.slug,
        title: e.title,
        place: e.institution,
        period: e.period,
        href: articleHref.educations(e.slug),
      })),
    ],
    (r) => r.period
  ).map((r) => ({ ...r, at: parsePeriod(r.period) }));

  const dated = rows.flatMap((r) => (r.at ? [r.at] : []));
  if (rows.length === 0) return null;

  // The axis covers whole years.
  const firstYear = Math.floor(Math.min(...dated.map((d) => d.start), thisMonth()) / 12);
  const lastYear = Math.floor(Math.max(...dated.map((d) => d.end), firstYear * 12) / 12);
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i);
  const span = years.length * 12;
  const percent = (months: number) => `${(months / span) * 100}%`;

  return (
    <div>
      <ul className="flex gap-6 text-[15px] font-medium" aria-label="Legend">
        {Object.values(KIND).map((k) => (
          <li key={k.label} className="flex items-center gap-2">
            <span aria-hidden="true" className={cn("h-3 w-3 rounded-swatch", k.bar)} />
            {k.label}
          </li>
        ))}
      </ul>

      <div className="relative mt-6">
        {/* Year lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 right-0 flex lg:left-[calc(24rem+3rem)]"
        >
          {years.map((year) => (
            <div key={year} className="flex-1 border-l">
              <span className="block pl-2 text-[15px] leading-none text-faint">{year}</span>
            </div>
          ))}
        </div>

        <ul className="relative pt-8">
          {rows.map((row) => (
            <li
              key={`${row.kind}-${row.slug}`}
              className="group relative grid gap-x-12 gap-y-3 py-4 lg:grid-cols-[24rem_1fr] lg:items-center"
            >
              <div className="justify-self-start bg-white pr-3 lg:bg-transparent">
                <h3 className="text-lg font-bold leading-snug">
                  <Link href={row.href} className="after:absolute after:inset-0 group-hover:text-violet-700">
                    {row.title}
                  </Link>
                </h3>
                <p className="mt-0.5 text-base leading-snug text-soft">{row.place}</p>
                <p className="mt-0.5 text-[15px] leading-snug text-soft">{row.period}</p>
              </div>
              {row.at && (
                <div className="h-4">
                  <div
                    className={cn(
                      "h-full min-w-[10px] rounded-[4px] transition-opacity group-hover:opacity-80",
                      KIND[row.kind].bar
                    )}
                    style={{
                      marginLeft: percent(row.at.start - firstYear * 12),
                      width: percent(row.at.end - row.at.start + 1),
                    }}
                  />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
