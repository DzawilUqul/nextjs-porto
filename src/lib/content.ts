// ============================================================
// Content for the public site.
// Reads from Supabase when connected and falls back to the
// built-in content, so the site always renders.
// ============================================================

import { cache } from "react";
import { isSupabaseConfigured, readContentSection } from "@/lib/supabase";
import { contentDefaults } from "@/lib/defaults";
import { publicProject } from "@/lib/works";
import type {
  AboutContent,
  Certification,
  CertificateEntry,
  ContactContent,
  Education,
  HeroContent,
  HeroStat,
  Project,
  Service,
  SiteContent,
  Skill,
  WorkExperience,
} from "@/types";

const load = cache(async (key: string): Promise<unknown> => {
  if (!isSupabaseConfigured()) return contentDefaults[key];
  try {
    return (await readContentSection(key, { cached: true })) ?? contentDefaults[key];
  } catch (err) {
    console.error(err);
    return contentDefaults[key];
  }
});

const section =
  <T,>(key: string) =>
  () =>
    load(key) as Promise<T>;

export const getSite = section<SiteContent>("site");
export const getHero = section<HeroContent>("hero");
export const getAbout = section<AboutContent>("about");
export const getServices = section<Service[]>("services");
export const getStats = section<HeroStat[]>("stats");
export const getSkills = section<Skill[]>("skills");
export const getCertificates = section<CertificateEntry[]>("certificates");
export const getContact = section<ContactContent>("contact");
export const getEducations = section<Education[]>("educations");
export const getExperiences = section<WorkExperience[]>("experiences");
export const getCertifications = section<Certification[]>("certifications");

/** Projects, with private live addresses removed before they reach a page. */
export const getProjects = cache(async (): Promise<Project[]> =>
  ((await load("projects")) as Project[]).map(publicProject)
);
