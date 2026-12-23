// Finds content that is valid but would let a visitor down.

import { parsePeriod, thisMonth } from "@/lib/period";
import { entryTitle } from "@/lib/validate";
import type { Certification, ContactContent, Project, WorkExperience } from "@/types";

export interface Finding {
  section: string;
  index?: number;
  title: string;
  issue: string;
}

const TEMPLATE_PICTURE = /\/assets\/(work\/thumb-\d|about\/img|contact\/img|hero\/dev)\b/;

export function audit(content: Record<string, unknown>, assets: string[]): Finding[] {
  const findings: Finding[] = [];
  const known = new Set(assets);
  const list = <T,>(key: string) => (Array.isArray(content[key]) ? (content[key] as T[]) : []);

  const pictures = (section: string, index: number, entry: { primaryImage?: string; galleryImages?: string[] }) => {
    const all = [entry.primaryImage, ...(entry.galleryImages ?? [])].filter((s): s is string => Boolean(s));
    const title = entryTitle(entry, "Untitled");
    if (all.some((s) => TEMPLATE_PICTURE.test(s)))
      findings.push({ section, index, title, issue: "Uses a template picture that does not show this work." });
    if (all.some((s) => s.startsWith("/assets/") && known.size > 0 && !known.has(s)))
      findings.push({ section, index, title, issue: "Points to a picture that does not exist." });
  };

  list<WorkExperience>("experiences").forEach((e, i) => pictures("experiences", i, e));
  if (!list<WorkExperience>("experiences").some((e) => (parsePeriod(e.period)?.end ?? 0) >= thisMonth())) {
    findings.push({
      section: "experiences",
      title: "Work experience",
      issue: "No current job is listed, so your timeline ends in the past.",
    });
  }

  const contact = (content.contact ?? {}) as Partial<ContactContent>;
  if (/3456[-\s]?7890/.test(contact.phone ?? ""))
    findings.push({ section: "contact", title: "Contact", issue: "The phone number is a sample, not yours." });

  list<Certification>("certifications").forEach((c, i) => {
    const title = entryTitle(c, "Untitled");
    pictures("certifications", i, c);
    if ((parsePeriod(c.date)?.start ?? 0) > thisMonth())
      findings.push({ section: "certifications", index: i, title, issue: "The date is in the future." });
    if (!c.primaryImage && !c.link)
      findings.push({ section: "certifications", index: i, title, issue: "Has no scan or address to verify it." });
  });

  list<Project>("projects").forEach((p, i) => {
    pictures("projects", i, p);
    if (!p.summary?.trim())
      findings.push({ section: "projects", index: i, title: entryTitle(p, "Untitled"), issue: "Has no summary." });
  });

  return findings;
}
