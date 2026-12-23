"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FiSearch, FiX } from "react-icons/fi";
import { KnitChip } from "@/components/knit/Knit";
import { motifFor } from "@/lib/motifs";
import { categoryCounts, filterProjects, type WorkFilter } from "@/lib/works";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";
import WorksList from "./WorksList";

const EMPTY: WorkFilter = { query: "", category: "", tool: "" };

export default function WorksExplorer({ projects }: { projects: Project[] }) {
  const params = useSearchParams();
  const [filter, setFilter] = useState<WorkFilter>({
    query: params.get("q") ?? "",
    category: params.get("category") ?? "",
    tool: params.get("tool") ?? "",
  });

  const categories = useMemo(() => categoryCounts(projects), [projects]);
  const results = useMemo(() => filterProjects(projects, filter), [projects, filter]);
  const active = Boolean(filter.query.trim() || filter.category || filter.tool);

  // Keep the address in step, so a filtered list can be shared or reloaded.
  useEffect(() => {
    const next = new URLSearchParams();
    if (filter.query.trim()) next.set("q", filter.query.trim());
    if (filter.category) next.set("category", filter.category);
    if (filter.tool) next.set("tool", filter.tool);
    const text = next.toString();
    const search = text ? `?${text}` : "";
    if (window.location.search !== search) {
      window.history.replaceState(null, "", window.location.pathname + search);
    }
  }, [filter]);

  const set = (patch: Partial<WorkFilter>) => setFilter((f) => ({ ...f, ...patch }));

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-[22rem_1fr] lg:gap-10">
        <div>
          <label htmlFor="work-search" className="field-label">
            Search projects
          </label>
          <div className="relative">
            <FiSearch aria-hidden="true" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-faint" />
            <input
              id="work-search"
              type="search"
              value={filter.query}
              onChange={(e) => set({ query: e.target.value })}
              placeholder="Try Salesforce or scraping"
              className="field pl-10"
            />
          </div>
        </div>

        <fieldset className="min-w-0">
          <legend className="field-label">Kind of work</legend>
          {/* One scrolling row on phones, so the projects stay close to the top. */}
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {categories.map(({ name, count }) => {
              const on = filter.category.toLowerCase() === name.toLowerCase();
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={on}
                  onClick={() => set({ category: on ? "" : name })}
                  className={cn(
                    "inline-flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-control border py-1 pl-1.5 pr-3.5 text-base font-medium transition-colors",
                    on
                      ? "border-violet-600 bg-violet-600 text-white"
                      : "border-zinc-300 bg-white hover:border-violet-600 hover:text-violet-700"
                  )}
                >
                  <KnitChip motif={motifFor(name)} className="h-8 w-12" />
                  {name}
                  <span className={cn("text-[15px]", on ? "text-violet-100" : "text-faint")}>{count}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="mt-8 flex min-h-[44px] flex-wrap items-center gap-x-5 gap-y-2">
        <p aria-live="polite" className="font-semibold">
          {active ? `${results.length} of ${projects.length} projects` : `${projects.length} projects`}
        </p>
        {filter.tool && (
          <button
            type="button"
            onClick={() => set({ tool: "" })}
            aria-label={`Stop filtering by ${filter.tool}`}
            className="inline-flex min-h-[36px] items-center gap-2 rounded-control bg-violet-100 px-3 font-medium text-violet-900 hover:bg-violet-200"
          >
            Uses {filter.tool}
            <FiX aria-hidden="true" />
          </button>
        )}
        {active && (
          <button type="button" onClick={() => setFilter(EMPTY)} className="link">
            Show all projects
          </button>
        )}
      </div>

      <div className="mt-2">
        {results.length > 0 ? (
          <WorksList projects={results} />
        ) : (
          <div className="border-t py-14">
            <p className="heading">No projects match</p>
            <p className="mt-2 max-w-prose text-soft">Check the spelling, or search for a tool or client instead.</p>
          </div>
        )}
      </div>
    </>
  );
}
