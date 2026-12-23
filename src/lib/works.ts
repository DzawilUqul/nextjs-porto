import type { Project } from "@/types";

/** Remove the live address unless it is marked as public, but keep the fact that it is live. */
export function publicProject({ link, ...project }: Project): Project {
  const isLive = Boolean(link) || Boolean(project.isLive);
  return link && project.linkPublic ? { ...project, link, isLive } : { ...project, isLive };
}

/** The one-line summary, or the first sentence when none was written. */
export function summaryOf(item: { summary?: string; description: string }, max = 170): string {
  if (item.summary?.trim()) return item.summary.trim();
  const first = item.description.split(/(?<=[.!?])\s+(?=[A-Z])/)[0]?.trim() ?? "";
  if (first.length <= max) return first;
  return first.slice(0, max).replace(/[\s,;:—-]+\S*$/, "") + "…";
}

export const worksHref = (params: { category?: string; tool?: string }) => {
  const query = new URLSearchParams();
  if (params.category) query.set("category", params.category);
  if (params.tool) query.set("tool", params.tool);
  const text = query.toString();
  return text ? `/works?${text}` : "/works";
};

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

export const usesTool = (project: Project, tool: string) =>
  (project.technologies ?? []).some((t) => same(t.name, tool));

export const inCategory = (project: Project, category: string) =>
  (project.categories ?? []).some((c) => same(c, category));

/** Categories in use, most projects first. */
export function categoryCounts(projects: Project[]): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const p of projects) {
    for (const c of p.categories ?? []) counts.set(c, (counts.get(c) ?? 0) + 1);
  }
  return Array.from(counts, ([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
}

export interface WorkFilter {
  query: string;
  category: string;
  tool: string;
}

export function filterProjects(projects: Project[], { query, category, tool }: WorkFilter): Project[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return projects.filter((p) => {
    if (category && !inCategory(p, category)) return false;
    if (tool && !usesTool(p, tool)) return false;
    if (words.length === 0) return true;
    const text = [
      p.title,
      p.summary,
      p.description,
      p.client,
      ...(p.categories ?? []),
      ...(p.technologies ?? []).map((t) => t.name),
    ]
      .join(" ")
      .toLowerCase();
    return words.every((w) => text.includes(w));
  });
}

/** Projects that share the most categories, client and tools with this one. */
export function relatedProjects(projects: Project[], current: Project, limit = 3): Project[] {
  const tools = new Set((current.technologies ?? []).map((t) => t.name.toLowerCase()));
  return projects
    .filter((p) => p.slug !== current.slug)
    .map((p) => ({
      p,
      score:
        (p.categories ?? []).filter((c) => inCategory(current, c)).length * 4 +
        (p.client && p.client === current.client ? 1 : 0) +
        (p.technologies ?? []).filter((t) => tools.has(t.name.toLowerCase())).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ p }) => p);
}
