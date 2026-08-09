// ============================================================
// Unified Type System for Data-Driven Portfolio
// ============================================================

/**
 * Technology with string-based icon reference.
 * The `iconName` maps to a react-icons component via IconMapper.
 * e.g. "SiReact", "SiNextdotjs", "FaGamepad"
 */
export interface Technology {
  name: string;
  iconName: string;
}

/**
 * Detail section within a content item.
 * Replaces the old `ListItem` type — used for project breakdowns,
 * experience highlights, etc.
 */
export interface ContentDetail {
  title: string;
  description: string;
  images: string[];
}

// ============================================================
// Project / Work Item
// ============================================================

/** Category enum for works filtering */
export enum WorkCategory {
  All = "All",
  GameDev = "Game Dev",
  DataScience = "Data Science",
  ComputerVision = "Computer Vision",
  WebDev = "Web Dev",
  AI = "AI",
}

/**
 * A project or work item (games, AI projects, web apps, etc.)
 */
export interface Project {
  slug: string;
  title: string;
  description: string;
  primaryImage: string;
  galleryImages: string[];
  technologies: Technology[];
  categories: WorkCategory[];
  link?: string;
  isComingSoon?: boolean;
  github?: string;
  youtube?: string;
  relatedLink?: string;
  author?: string;
  publishedDate?: string;
  /** Sections shown on the detail page */
  details?: ContentDetail[];
  footerText?: string;
  footerImages?: string[];
}

// ============================================================
// Education
// ============================================================

export interface Education {
  slug: string;
  title: string;
  program: string;
  institution: string;
  period: string;
  description: string;
  primaryImage: string;
  galleryImages: string[];
  author?: string;
  publishedDate?: string;
  /** Sections shown on the detail page (e.g. projects completed) */
  details?: ContentDetail[];
  detailsHeading?: string;
  footerText?: string;
  footerImages?: string[];
}

// ============================================================
// Work Experience
// ============================================================

export interface WorkExperience {
  slug: string;
  title: string;
  program: string;
  company: string;
  period: string;
  description: string;
  primaryImage: string;
  galleryImages: string[];
  technologies: Technology[];
  author?: string;
  publishedDate?: string;
  github?: string;
  relatedLink?: string;
  /** Sections shown on the detail page */
  details?: ContentDetail[];
  detailsHeading?: string;
  footerText?: string;
  footerImages?: string[];
}

// ============================================================
// Certification / Skill
// ============================================================

export interface Certification {
  slug: string;
  title: string;
  issuer: string;
  date: string;
  credential?: string;
  description: string;
  primaryImage: string;
  galleryImages: string[];
  link?: string;
  categories: string[];
  author?: string;
  publishedDate?: string;
  /** Sections shown on the detail page */
  details?: ContentDetail[];
  detailsHeading?: string;
  footerText?: string;
  footerImages?: string[];
}

// ============================================================
// Certificate entry for the marquee/testimonial section
// ============================================================

export interface CertificateEntry {
  name: string;
  src: string;
}

// ============================================================
// Service entry
// ============================================================

export interface Service {
  iconName: string;
  title: string;
  description: string;
}

// ============================================================
// Skill entry for the marquee
// ============================================================

export interface Skill {
  name: string;
  src: string;
}

// ============================================================
// Editable "section" content (managed via the admin panel)
// Shape of each row in the `content` table (keyed documents)
// ============================================================

/** Row shape in the `content` table */
export interface ContentRow {
  key: string;
  data: unknown;
  updated_at?: string | null;
}

/** Sections stored as editable keyed documents */
export type ContentKey =
  | "site"
  | "hero"
  | "about"
  | "services"
  | "stats"
  | "skills"
  | "certificates"
  | "contact"
  | "projects"
  | "educations"
  | "experiences"
  | "certifications";

// ── Site ────────────────────────────────────────────────

export interface SiteContent {
  name: string;
  tagline: string;
  socials: SocialLink[];
}

export interface SocialLink {
  icon: string;
  path: string;
}

// ── Hero ────────────────────────────────────────────────

export interface HeroContent {
  kicker: string;
  title: string;
  words: string[];
  subtitle: string;
  image: string;
  imageAlt: string;
  primaryCta: { label: string; target: string };
  secondaryCta: { label: string; target: string };
}

export interface HeroStat {
  value: number;
  suffix: string;
  label: string;
}

// ── About ───────────────────────────────────────────────

export interface AboutContent {
  title: string;
  roleLine: string;
  paragraphs: string[];
  image: string;
  facts: { label: string; value: string }[];
}

// ── Contact ─────────────────────────────────────────────

export interface ContactContent {
  email: string;
  phone: string;
  location: string;
  formspreeId: string;
  ctaTitle: string;
  ctaDescription: string;
}
