// ============================================================
// One page layout for every kind of post. These functions turn a
// project, job, education entry or certificate into the same shape.
// ============================================================

import { motifFor, type MotifName } from "@/lib/motifs";
import { publicProject, worksHref } from "@/lib/works";
import type {
  Certification,
  ContentDetail,
  Education,
  Highlight,
  Project,
  Technology,
  WorkExperience,
} from "@/types";

export type ArticleKind = "projects" | "experiences" | "educations" | "certifications";

export interface ArticleLink {
  label: string;
  href: string;
  icon: "live" | "code" | "video" | "link";
}

export interface ArticleData {
  slug: string;
  title: string;
  summary?: string;
  motif: MotifName;
  /** Shown in place of a picture for projects only. */
  knitted: boolean;
  images: string[];
  facts: { label: string; value: string }[];
  tags: { label: string; href?: string }[];
  tools: Technology[];
  links: ArticleLink[];
  highlights: Highlight[];
  overview: string;
  sectionsHeading: string;
  sections: ContentDetail[];
  closing?: string;
  closingImages: string[];
}

const filled = (list: (string | undefined)[] | undefined): string[] =>
  Array.from(new Set((list ?? []).map((v) => v?.trim() ?? "").filter(Boolean)));

const facts = (entries: [string, string | undefined][]) =>
  entries.flatMap(([label, value]) => (value?.trim() ? [{ label, value: value.trim() }] : []));

const links = (entries: [string, string | undefined, ArticleLink["icon"]][]): ArticleLink[] =>
  entries.flatMap(([label, href, icon]) => (href?.trim() ? [{ label, href: href.trim(), icon }] : []));

type Shared = Pick<Project, "slug" | "title" | "description" | "primaryImage" | "galleryImages"> &
  Partial<Pick<Education, "details" | "detailsHeading" | "footerText" | "footerImages">>;

function base(item: Shared, defaultHeading: string) {
  const images = filled([item.primaryImage, ...(item.galleryImages ?? [])]);
  return {
    slug: item.slug,
    title: item.title,
    images,
    overview: item.description ?? "",
    sectionsHeading: item.detailsHeading?.trim().replace(/:$/, "") || defaultHeading,
    sections: (item.details ?? []).map((d) => ({ ...d, images: filled(d.images) })),
    closing: item.footerText?.trim() || undefined,
    // The old layout repeated gallery pictures at the end of the page.
    closingImages: filled(item.footerImages).filter((src) => !images.includes(src)),
  };
}

export function projectArticle(p: Project): ArticleData {
  return {
    ...base(p, "How it works"),
    summary: p.summary?.trim() || undefined,
    motif: motifFor(p.categories?.[0]),
    knitted: true,
    facts: facts([
      ["Client", p.client],
      ["Published", p.publishedDate],
      ["Status", p.isComingSoon ? "In progress" : p.isLive ? "Live in production" : undefined],
    ]),
    tags: (p.categories ?? []).map((c) => ({ label: c, href: worksHref({ category: c }) })),
    tools: p.technologies ?? [],
    links: links([
      ["Open live site", p.link, "live"],
      ["View code on GitHub", p.github, "code"],
      ["Watch on YouTube", p.youtube, "video"],
      ["Related link", p.relatedLink, "link"],
    ]),
    highlights: (p.highlights ?? []).filter((h) => h.value && h.label),
  };
}

export function experienceArticle(e: WorkExperience): ArticleData {
  return {
    ...base(e, "What I did"),
    motif: "zigzag",
    knitted: true,
    facts: facts([
      ["Organization", e.company],
      ["Period", e.period],
      ["Type", e.program],
    ]),
    tags: [],
    tools: e.technologies ?? [],
    links: links([
      ["View code on GitHub", e.github, "code"],
      ["Related link", e.relatedLink, "link"],
    ]),
    highlights: [],
  };
}

export function educationArticle(e: Education): ArticleData {
  return {
    ...base(e, "Projects and publications"),
    motif: "diamond",
    knitted: false,
    facts: facts([
      ["Institution", e.institution],
      ["Period", e.period],
      ["Program", e.program],
    ]),
    tags: [],
    tools: [],
    links: [],
    highlights: [],
  };
}

export function certificationArticle(c: Certification): ArticleData {
  return {
    ...base(c, "What it covers"),
    motif: "star",
    knitted: false,
    facts: facts([
      ["Issuer", c.issuer],
      ["Date", c.date],
      ["Credential ID", c.credential],
    ]),
    tags: (c.categories ?? []).map((label) => ({ label })),
    tools: [],
    links: links([["View certificate", c.link, "link"]]),
    highlights: [],
  };
}

/** Build the page for any collection. Used by the public pages and the admin preview. */
export function toArticle(kind: ArticleKind, item: unknown): ArticleData {
  switch (kind) {
    case "projects":
      return projectArticle(publicProject(item as Project));
    case "experiences":
      return experienceArticle(item as WorkExperience);
    case "educations":
      return educationArticle(item as Education);
    case "certifications":
      return certificationArticle(item as Certification);
  }
}

export const articleHref: Record<ArticleKind, (slug: string) => string> = {
  projects: (slug) => `/works/${slug}`,
  experiences: (slug) => `/journey/experience/${slug}`,
  educations: (slug) => `/journey/education/${slug}`,
  certifications: (slug) => `/journey/certificates/${slug}`,
};

export const anchorId = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "section";
