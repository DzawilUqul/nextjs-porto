import { WorkCategory } from "@/types";
import type { ArticleKind } from "@/lib/article";

// ============================================================
// Admin forms, described as data. The editor renders any section
// from its schema, so adding a field here is all it takes.
// ============================================================

export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "url"
  | "slug"
  | "boolean"
  | "select"
  | "tags" // several choices from `options`
  | "list" // several lines of text
  | "tools" // technologies with an icon
  | "image"
  | "images"
  | "object"
  | "array";

export interface FieldDef {
  key: string;
  label: string;
  type: FieldType;
  help?: string;
  placeholder?: string;
  required?: boolean;
  /** Heading this field sits under in long forms. */
  group?: string;
  options?: string[];
  /** For "list": give each entry several lines. */
  multiline?: boolean;
  /** For "object" and "array". */
  fields?: FieldDef[];
  /** For "array" and collections: what one entry is called. */
  itemName?: string;
}

export interface SectionSchema {
  key: string;
  title: string;
  description: string;
  menu: "Collections" | "Home page" | "Site";
  /** `data` is an array of entries. */
  collection?: boolean;
  itemName?: string;
  /** Entries with their own page get a list, a full editor and a preview. */
  article?: ArticleKind;
  /** Second line in the entry list. */
  subtitle?: string[];
  fields: FieldDef[];
}

type Extra = Partial<FieldDef>;
const make =
  (type: FieldType) =>
  (key: string, label: string, extra: Extra = {}): FieldDef => ({ key, label, type, ...extra });

const text = make("text");
const textarea = make("textarea");
const number = make("number");
const url = make("url");
const slug = make("slug");
const bool = make("boolean");
const select = make("select");
const tags = make("tags");
const list = make("list");
const tools = make("tools");
const image = make("image");
const images = make("images");
const object = make("object");
const array = make("array");

/** Put every field in a group under one heading. */
const group = (name: string, ...fields: FieldDef[]) => fields.map((f) => ({ ...f, group: name }));

const FORMAT_HELP =
  "Start a line with “- ” for a bullet. Use **bold**, `code` and [text](https://…) for links.";

const categories = Object.values(WorkCategory).filter((c) => c !== WorkCategory.All);

const sections = (heading: string) =>
  group(
    "Page sections",
    text("detailsHeading", "Heading above the sections", { placeholder: heading }),
    array("details", "Sections", {
      itemName: "section",
      fields: [
        text("title", "Title", { required: true }),
        textarea("description", "Text", { help: FORMAT_HELP }),
        images("images", "Pictures"),
      ],
    })
  );

const closing = group(
  "End of the page",
  textarea("footerText", "Closing line", { help: "One sentence, shown large at the end." }),
  images("footerImages", "More pictures")
);

const pictures = group(
  "Pictures",
  image("primaryImage", "Cover", { help: "Shown first on the page and in lists." }),
  images("galleryImages", "Gallery")
);

const page = (prefix: string) => [
  text("title", "Title", { required: true }),
  slug("slug", "Address", { required: true, placeholder: prefix }),
];

export const schemas: Record<string, SectionSchema> = {
  projects: {
    key: "projects",
    title: "Projects",
    description: "The first seven appear on the home page. All of them appear on Works, in this order.",
    menu: "Collections",
    collection: true,
    itemName: "project",
    article: "projects",
    subtitle: ["client", "categories"],
    fields: [
      ...group(
        "Basics",
        ...page("/works/"),
        textarea("summary", "Summary", {
          help: "One sentence in plain words. This is what people read in lists.",
        }),
        textarea("description", "Overview", { required: true, help: FORMAT_HELP }),
        text("client", "Client"),
        text("publishedDate", "Published", { placeholder: "March 2026" }),
        bool("isComingSoon", "Still in progress")
      ),
      ...pictures,
      ...group(
        "Kind of work and tools",
        tags("categories", "Kind of work", { options: categories, help: "The first one decides the knitted cover." }),
        tools("technologies", "Built with")
      ),
      ...group(
        "Key figures",
        array("highlights", "Figures", {
          itemName: "figure",
          help: "Two to four numbers that show the size of the work.",
          fields: [
            text("value", "Number", { required: true, placeholder: "76" }),
            text("label", "What it counts", { required: true, placeholder: "warehouse tables" }),
          ],
        })
      ),
      ...group(
        "Links",
        bool("isLive", "Live in production", { help: "Shows this label on the site. Always on when a live address is filled in." }),
        url("link", "Live address", { help: "Only you see it, unless you tick the box below." }),
        bool("linkPublic", "Show the live address to visitors", { help: "Leave this off for internal systems." }),
        url("github", "GitHub"),
        url("youtube", "YouTube"),
        url("relatedLink", "Related link")
      ),
      ...sections("How it works"),
      ...closing,
    ],
  },
  experiences: {
    key: "experiences",
    title: "Work experience",
    description: "Sorted by date on the site, whatever the order here.",
    menu: "Collections",
    collection: true,
    itemName: "job",
    article: "experiences",
    subtitle: ["company", "period"],
    fields: [
      ...group(
        "Basics",
        ...page("/journey/experience/"),
        text("company", "Organization", { required: true }),
        text("program", "Type", { placeholder: "Internship" }),
        text("period", "Period", {
          required: true,
          placeholder: "April 2024 - June 2025",
          help: "Write month and year in English. Use “Present” for a current job.",
        }),
        textarea("description", "Overview", { required: true, help: FORMAT_HELP })
      ),
      ...pictures,
      ...group("Tools", tools("technologies", "Built with")),
      ...group("Links", url("github", "GitHub"), url("relatedLink", "Related link")),
      ...sections("What I did"),
      ...closing,
    ],
  },
  educations: {
    key: "educations",
    title: "Education",
    description: "Sorted by date on the site, whatever the order here.",
    menu: "Collections",
    collection: true,
    itemName: "education entry",
    article: "educations",
    subtitle: ["institution", "period"],
    fields: [
      ...group(
        "Basics",
        ...page("/journey/education/"),
        text("institution", "Institution", { required: true }),
        text("program", "Program"),
        text("period", "Period", {
          required: true,
          placeholder: "September 2022 - March 2026",
          help: "Write month and year in English.",
        }),
        textarea("description", "Overview", { required: true, help: FORMAT_HELP })
      ),
      ...pictures,
      ...sections("Projects and publications"),
      ...closing,
    ],
  },
  certifications: {
    key: "certifications",
    title: "Certificates",
    description: "Each certificate has its own page. Sorted by date on the site.",
    menu: "Collections",
    collection: true,
    itemName: "certificate",
    article: "certifications",
    subtitle: ["issuer", "date"],
    fields: [
      ...group(
        "Basics",
        ...page("/journey/certificates/"),
        text("issuer", "Issuer", { required: true }),
        text("date", "Date issued", { required: true, placeholder: "January 28, 2025" }),
        text("credential", "Credential ID"),
        url("link", "Address to verify it"),
        list("categories", "Topics"),
        textarea("description", "Overview", { required: true, help: FORMAT_HELP })
      ),
      ...pictures,
      ...sections("What it covers"),
      ...closing,
    ],
  },
  hero: {
    key: "hero",
    title: "Opening",
    description: "The first thing visitors see: headline, short introduction and portrait.",
    menu: "Home page",
    fields: [
      text("title", "Headline", { required: true, help: "The topics below are added to the end." }),
      list("words", "Topics in the headline", { help: "Shown as one sentence: “AI systems, data pipelines and …”" }),
      textarea("subtitle", "Introduction", { required: true }),
      text("kicker", "Availability", { placeholder: "Open for opportunities and collaborations" }),
      image("image", "Portrait", { help: "A cut-out with a transparent background works best." }),
      text("imageAlt", "Portrait description", { help: "Read aloud to people who cannot see the picture." }),
      object("primaryCta", "Contact button", {
        fields: [text("label", "Label"), text("target", "Goes to", { placeholder: "#contact" })],
      }),
      object("secondaryCta", "Work button", {
        fields: [text("label", "Label"), text("target", "Goes to", { placeholder: "/works" })],
      }),
    ],
  },
  stats: {
    key: "stats",
    title: "Opening figures",
    description: "The small numbers under the introduction.",
    menu: "Home page",
    collection: true,
    itemName: "figure",
    fields: [
      number("value", "Number", { required: true }),
      text("suffix", "After the number", { placeholder: "+" }),
      text("label", "What it counts", { required: true }),
    ],
  },
  services: {
    key: "services",
    title: "What I do",
    description: "Each service links to the matching projects.",
    menu: "Home page",
    collection: true,
    itemName: "service",
    fields: [
      text("title", "Title", { required: true }),
      select("category", "Matching projects", { options: categories }),
      textarea("description", "Description", { required: true }),
    ],
  },
  skills: {
    key: "skills",
    title: "Tools",
    description: "Use the same name as in your projects, so the site can count them.",
    menu: "Home page",
    collection: true,
    itemName: "tool",
    fields: [text("name", "Name", { required: true })],
  },
  about: {
    key: "about",
    title: "About",
    description: "Your introduction, portrait and quick facts.",
    menu: "Home page",
    fields: [
      text("title", "Title", { required: true }),
      list("paragraphs", "Paragraphs", { multiline: true }),
      image("image", "Portrait"),
      array("facts", "Quick facts", {
        itemName: "fact",
        fields: [text("label", "Label", { required: true }), text("value", "Value", { required: true })],
      }),
    ],
  },
  certificates: {
    key: "certificates",
    title: "Certificate scans",
    description: "Pictures next to the certificate list on Journey. Visitors can open them full size.",
    menu: "Collections",
    collection: true,
    itemName: "scan",
    fields: [text("name", "Name", { required: true }), image("src", "Picture", { required: true })],
  },
  contact: {
    key: "contact",
    title: "Contact",
    description: "How people reach you, and where the form sends messages.",
    menu: "Site",
    fields: [
      text("ctaTitle", "Title", { required: true }),
      textarea("ctaDescription", "Introduction"),
      text("email", "Email", { required: true }),
      text("phone", "Phone", { help: "Leave empty to hide it." }),
      text("location", "Location"),
      text("formspreeId", "Formspree form ID", { help: "Leave empty to hide the form." }),
    ],
  },
  site: {
    key: "site",
    title: "Name and social links",
    description: "Shown in the header and footer of every page.",
    menu: "Site",
    fields: [
      text("name", "Name", { required: true }),
      text("tagline", "Tagline"),
      array("socials", "Social links", {
        itemName: "link",
        help: "GitHub, LinkedIn, Instagram and email are recognized from the address.",
        fields: [url("path", "Address", { required: true, placeholder: "https://github.com/…" })],
      }),
    ],
  },
};

export const schemaList = Object.values(schemas);

export function isValidAdminSection(key: string): boolean {
  return Object.prototype.hasOwnProperty.call(schemas, key);
}
