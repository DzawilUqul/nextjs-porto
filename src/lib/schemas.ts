import { WorkCategory } from "@/types";

// ============================================================
// Admin editor schemas — declarative forms for every editable
// section. These definitions drive the generic SectionEditor.
// ============================================================

export type FieldType = "text" | "textarea" | "number" | "list" | "object" | "array";

export interface FieldDef {
  key: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  options?: string[];
  /** For type "object": the sub-fields. */
  fields?: FieldDef[];
  /** For type "array": the sub-fields of each item. */
  itemFields?: FieldDef[];
}

export interface SectionSchema {
  key: string;
  title: string;
  description: string;
  /** When true, `data` is an array of items rendered as cards. */
  collection?: boolean;
  fields: FieldDef[];
}

const text = (key: string, label: string, placeholder?: string): FieldDef => ({
  key,
  label,
  type: "text",
  placeholder,
});
const field = text;
const textarea = (key: string, label: string, placeholder?: string): FieldDef => ({
  key,
  label,
  type: "textarea",
  placeholder,
});
const number = (key: string, label: string): FieldDef => ({ key, label, type: "number" });

export const siteSchema: SectionSchema = {
  key: "site",
  title: "Site",
  description: "The name, tagline and social links shown across the site.",
  fields: [
    field("name", "Name"),
    field("tagline", "Tagline"),
    {
      key: "socials",
      label: "Social links",
      type: "array",
      itemFields: [
        field("icon", "Icon (e.g. FaGithub, FaLinkedin, FaEnvelope, RiInstagramFill)"),
        field("path", "URL"),
      ],
    },
  ],
};

export const heroSchema: SectionSchema = {
  key: "hero",
  title: "Hero",
  description: "The opening section — headline, animated words, image and CTAs.",
  fields: [
    field("kicker", "Availability badge text"),
    field("title", "Headline (before animated words)", "e.g. I build and design powerful"),
    {
      key: "words",
      label: "Animated words (one per line)",
      type: "list",
    },
    textarea("subtitle", "Subtitle", "Short description under the headline"),
    field("image", "Portrait image URL", "/assets/hero/lanyard.png"),
    field("imageAlt", "Portrait alt text"),
    {
      key: "primaryCta",
      label: "Primary button",
      type: "object",
      fields: [
        field("label", "Label"),
        field("target", "Target (scroll to section id)", "#contact"),
      ],
    },
    {
      key: "secondaryCta",
      label: "Secondary button",
      type: "object",
      fields: [
        field("label", "Label"),
        field("target", "Target (scroll to section id)", "#work"),
      ],
    },
  ],
};

export const aboutSchema: SectionSchema = {
  key: "about",
  title: "About me",
  description: "Your introduction, portrait and quick facts.",
  fields: [
    field("title", "Title", "I'm Dzawil Uqul"),
    field("roleLine", "Role line"),
    { key: "paragraphs", label: "Paragraphs (one per line)", type: "list" },
    field("image", "Portrait image", "/assets/hero/dzawil_lanyard.png"),
    {
      key: "facts",
      label: "Quick facts",
      type: "array",
      itemFields: [
        field("label", "Fact label", "e.g. Age"),
        field("value", "Fact value", "e.g. 25"),
      ],
    },
  ],
};

export const servicesSchema: SectionSchema = {
  key: "services",
  title: "Services",
  description: "Cards in the “What I do” grid. Icon names map to react-icons.",
  collection: true,
  fields: [
    field("iconName", "Icon (e.g. FaCamera, FaChartLine, FaComments, FaRobot)"),
    field("title", "Title"),
    textarea("description", "Description"),
  ],
};

export const statsSchema: SectionSchema = {
  key: "stats",
  title: "Hero stats",
  description: "The counters under the hero headline.",
  collection: true,
  fields: [
    number("value", "Number"),
    field("suffix", "Suffix", "+"),
    field("label", "Label"),
  ],
};

export const skillsSchema: SectionSchema = {
  key: "skills",
  title: "Skills marquee",
  description: "The scrolling technology logos under the hero.",
  collection: true,
  fields: [
    field("name", "Name"),
    field("src", "Logo URL (SVG)"),
  ],
};

export const certificatesSchema: SectionSchema = {
  key: "certificates",
  title: "Certificates",
  description: "Items in the certificate marquee.",
  collection: true,
  fields: [field("name", "Name"), field("src", "Image URL")],
};

export const contactSchema: SectionSchema = {
  key: "contact",
  title: "Contact",
  description: "Contact details and the Formspree form id.",
  fields: [
    field("email", "Email"),
    field("phone", "Phone"),
    field("location", "Location"),
    field("formspreeId", "Formspree form id", "xovqlnjk"),
    field("ctaTitle", "Section title"),
    textarea("ctaDescription", "Section description"),
  ],
};

// ── Collections (projects, journey) ─────────────────────────

const categories = Object.values(WorkCategory).filter((c) => c !== WorkCategory.All);
const menu = (key: string, label: string, options: string[]): FieldDef => ({
  key,
  label,
  type: "list",
  options,
});

const detailFields: FieldDef[] = [
  field("title", "Section title"),
  textarea("description", "Description"),
  { key: "images", label: "Images (one per line)", type: "list" },
];

export const projectsSchema: SectionSchema = {
  key: "projects",
  title: "Projects",
  description: "The works shown on the home page and /works.",
  collection: true,
  fields: [
    field("slug", "Slug (URL)"),
    field("title", "Title"),
    textarea("description", "Description"),
    field("primaryImage", "Cover image"),
    { key: "galleryImages", label: "Gallery images (one per line)", type: "list" },
    {
      key: "technologies",
      label: "Technologies",
      type: "array",
      itemFields: [field("iconName", "Icon name", "SiPython / SiTensorflow"), field("name", "Name")],
    },
    menu("categories", "Categories (one per line)", categories),
    field("github", "GitHub URL"),
    field("youtube", "YouTube URL"),
    field("relatedLink", "Related link"),
    field("link", "Live URL"),
    field("author", "Author"),
    field("publishedDate", "Published date"),
    {
      key: "details",
      label: "Detail sections (shown on the detail page)",
      type: "array",
      itemFields: detailFields,
    },
    field("detailsHeading", "Detail heading", "Project Highlights"),
    textarea("footerText", "Footer text"),
    { key: "footerImages", label: "Footer images (one per line)", type: "list" },
  ],
};

export const educationsSchema: SectionSchema = {
  key: "educations",
  title: "Education",
  description: "Entries in the Journey → Education tab.",
  collection: true,
  fields: [
    field("slug", "Slug (URL)"),
    field("title", "Title"),
    field("program", "Program"),
    field("institution", "Institution"),
    field("period", "Period"),
    textarea("description", "Description"),
    field("primaryImage", "Primary image"),
    { key: "galleryImages", label: "Gallery images (one per line)", type: "list" },
    {
      key: "details",
      label: "Detail sections",
      type: "array",
      itemFields: detailFields,
    },
    field("detailsHeading", "Detail heading"),
    textarea("footerText", "Footer text"),
    { key: "footerImages", label: "Footer images (one per line)", type: "list" },
  ],
};

export const experiencesSchema: SectionSchema = {
  key: "experiences",
  title: "Work experience",
  description: "Entries in the Journey → Experience tab.",
  collection: true,
  fields: [
    field("slug", "Slug (URL)"),
    field("title", "Title"),
    field("program", "Program"),
    field("company", "Company"),
    field("period", "Period"),
    textarea("description", "Description"),
    field("primaryImage", "Primary image"),
    { key: "galleryImages", label: "Gallery images (one per line)", type: "list" },
    {
      key: "technologies",
      label: "Technologies",
      type: "array",
      itemFields: [field("iconName", "Icon name"), field("name", "Name")],
    },
    field("github", "GitHub URL"),
    field("relatedLink", "Related link"),
    {
      key: "details",
      label: "Detail sections",
      type: "array",
      itemFields: detailFields,
    },
    field("detailsHeading", "Detail heading"),
    textarea("footerText", "Footer text"),
    { key: "footerImages", label: "Footer images (one per line)", type: "list" },
  ],
};

export const certificationsSchema: SectionSchema = {
  key: "certifications",
  title: "Certifications",
  description: "Entries in the Journey → My Skills tab.",
  collection: true,
  fields: [
    field("slug", "Slug (URL)"),
    field("title", "Title"),
    field("issuer", "Issuer"),
    field("date", "Date"),
    field("credential", "Credential id"),
    textarea("description", "Description"),
    field("primaryImage", "Primary image"),
    { key: "galleryImages", label: "Gallery images (one per line)", type: "list" },
    field("link", "Credential URL"),
    menu("categories", "Categories (one per line)", ["AI", "Cloud", "Deep Learning", "AWS", "Data Science", "Machine Learning"]),
    {
      key: "details",
      label: "Detail sections",
      type: "array",
      itemFields: detailFields,
    },
    field("detailsHeading", "Detail heading"),
    textarea("footerText", "Footer text"),
    { key: "footerImages", label: "Footer images (one per line)", type: "list" },
  ],
};

export const schemas: Record<string, SectionSchema> = {
  site: siteSchema,
  hero: heroSchema,
  about: aboutSchema,
  services: servicesSchema,
  stats: statsSchema,
  skills: skillsSchema,
  certificates: certificatesSchema,
  contact: contactSchema,
  projects: projectsSchema,
  educations: educationsSchema,
  experiences: experiencesSchema,
  certifications: certificationsSchema,
};

export function isValidAdminSection(key: string): boolean {
  return key in schemas;
}