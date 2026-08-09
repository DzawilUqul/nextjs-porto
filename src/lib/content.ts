// ============================================================
// Content access layer.
// Every section reads from Supabase when configured, otherwise
// falls back to the static data — the site always renders.
// ============================================================

import { readContentSection, isSupabaseConfigured } from "@/lib/supabase";
import {
  defaultHero,
  defaultAbout,
  defaultServices,
  defaultStats,
  defaultSkills,
  defaultCertificates,
  defaultContact,
  contentDefaults,
} from "@/lib/defaults";
import { projectsData, educationData, experienceData, certificationData } from "@/data";
import type {
  SiteContent,
  HeroContent,
  AboutContent,
  Service,
  HeroStat,
  Skill,
  CertificateEntry,
  ContactContent,
  Project,
  Education,
  WorkExperience,
  Certification,
} from "@/types";

const cache = new Map<string, unknown>();

async function getContent<T>(key: string, fallback: T): Promise<T> {
  if (!isSupabaseConfigured()) return fallback;

  if (!cache.has(key)) {
    const value = await readContentSection<T>(key);
    cache.set(key, value ?? fallback);
  }
  return cache.get(key) as T;
}

export function invalidateContentCache(): void {
  cache.clear();
}

export function isContentConfigured(): boolean {
  return isSupabaseConfigured();
}

// ── Sections ────────────────────────────────────────────────

export const getSite = () => getContent<SiteContent>("site", contentDefaults.site as SiteContent);
export const getHero = () => getContent<HeroContent>("hero", defaultHero);
export const getAbout = () => getContent<AboutContent>("about", defaultAbout);
export const getServices = () => getContent<Service[]>("services", defaultServices);
export const getStats = () => getContent<HeroStat[]>("stats", defaultStats);
export const getSkills = () => getContent<Skill[]>("skills", defaultSkills);
export const getCertificates = () =>
  getContent<CertificateEntry[]>("certificates", defaultCertificates);
export const getContact = () => getContent<ContactContent>("contact", defaultContact);

// ── Collections ─────────────────────────────────────────────

export const getProjects = () => getContent<Project[]>("projects", projectsData);
export const getEducations = () => getContent<Education[]>("educations", educationData);
export const getExperiences = () => getContent<WorkExperience[]>("experiences", experienceData);
export const getCertifications = () =>
  getContent<Certification[]>("certifications", certificationData);

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const projects = await getProjects();
  return projects.find((p) => p.slug === slug);
}

export async function getEducationBySlug(slug: string): Promise<Education | undefined> {
  const educations = await getEducations();
  return educations.find((e) => e.slug === slug);
}

export async function getExperienceBySlug(slug: string): Promise<WorkExperience | undefined> {
  const experiences = await getExperiences();
  return experiences.find((e) => e.slug === slug);
}

export async function getCertificationBySlug(slug: string): Promise<Certification | undefined> {
  const certifications = await getCertifications();
  return certifications.find((c) => c.slug === slug);
}

/** All editable keys (used by the admin panel). */
export function getAllContentKeys(): string[] {
  return Object.keys(contentDefaults);
}