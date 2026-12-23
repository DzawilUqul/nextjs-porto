import type { FieldDef, SectionSchema } from "@/lib/schemas";

export interface Problem {
  /** Position in the collection, when the section is one. */
  index?: number;
  /** Top-level field the problem is in. */
  field: string;
  message: string;
}

type Rec = Record<string, unknown>;
const isRecord = (v: unknown): v is Rec => typeof v === "object" && v !== null && !Array.isArray(v);
const isEmpty = (v: unknown) =>
  v === undefined || v === null || (typeof v === "string" && !v.trim()) || (Array.isArray(v) && v.length === 0);

const SLUG = /^[A-Za-z0-9]+(?:[-_][A-Za-z0-9]+)*$/;
const URL_START = /^(https?:\/\/|mailto:|tel:|\/|#)/;

function checkField(field: FieldDef, value: unknown): string | null {
  if (isEmpty(value)) return field.required ? `${field.label} is empty.` : null;

  switch (field.type) {
    case "slug":
      return SLUG.test(String(value)) ? null : `${field.label} can only use letters, numbers and dashes.`;
    case "url":
      return URL_START.test(String(value)) ? null : `${field.label} must start with https://`;
    case "object":
      return checkAll(field.fields ?? [], value);
    case "array": {
      if (!Array.isArray(value)) return `${field.label} has the wrong format.`;
      for (let i = 0; i < value.length; i++) {
        const message = checkAll(field.fields ?? [], value[i]);
        if (message) return `${field.label}, number ${i + 1}: ${message}`;
      }
      return null;
    }
    default:
      return null;
  }
}

function checkAll(fields: FieldDef[], value: unknown): string | null {
  if (!isRecord(value)) return "The entry has the wrong format.";
  for (const field of fields) {
    const message = checkField(field, value[field.key]);
    if (message) return message;
  }
  return null;
}

export const entryTitle = (entry: unknown, fallback: string): string => {
  if (!isRecord(entry)) return fallback;
  return String(entry.title || entry.name || entry.label || "").trim() || fallback;
};

/** Everything that must be fixed before a section can be saved. */
export function validateSection(schema: SectionSchema, data: unknown): Problem[] {
  if (!schema.collection) {
    if (!isRecord(data)) return [{ field: "", message: "The section has the wrong format." }];
    return schema.fields.flatMap((f) => {
      const message = checkField(f, data[f.key]);
      return message ? [{ field: f.key, message }] : [];
    });
  }

  if (!Array.isArray(data)) return [{ field: "", message: "The section has the wrong format." }];

  const problems: Problem[] = [];
  const slugs = new Map<string, number>();
  data.forEach((entry, index) => {
    const name = entryTitle(entry, `Untitled ${schema.itemName ?? "entry"} (number ${index + 1})`);
    if (!isRecord(entry)) {
      problems.push({ index, field: "", message: `${name}: the entry has the wrong format.` });
      return;
    }
    for (const f of schema.fields) {
      const message = checkField(f, entry[f.key]);
      if (message) problems.push({ index, field: f.key, message: `${name}: ${message}` });
    }
    const slug = typeof entry.slug === "string" ? entry.slug.trim().toLowerCase() : "";
    if (!slug) return;
    const first = slugs.get(slug);
    if (first !== undefined) {
      problems.push({
        index,
        field: "slug",
        message: `${name}: the address “${slug}” is already used by ${entryTitle(data[first], "another entry")}.`,
      });
    } else slugs.set(slug, index);
  });
  return problems;
}

function cleanField(field: FieldDef, value: unknown): unknown {
  if (field.type === "object") return isRecord(value) ? cleanRecord(field.fields ?? [], value) : value;
  if (!Array.isArray(value)) return value;
  switch (field.type) {
    case "list":
    case "tags":
    case "images":
      return value.filter((v) => !isEmpty(v));
    case "tools":
      return value.filter((v) => isRecord(v) && !isEmpty(v.name));
    case "array":
      return value.map((v) => (isRecord(v) ? cleanRecord(field.fields ?? [], v) : v));
    default:
      return value;
  }
}

const cleanRecord = (fields: FieldDef[], record: Rec): Rec => {
  const next = { ...record };
  for (const f of fields) if (f.key in next) next[f.key] = cleanField(f, next[f.key]);
  return next;
};

/** Drop rows that were added but left blank. Fields the form does not know stay as they are. */
export function cleanSection(schema: SectionSchema, data: unknown): unknown {
  if (Array.isArray(data)) return data.map((e) => (isRecord(e) ? cleanRecord(schema.fields, e) : e));
  return isRecord(data) ? cleanRecord(schema.fields, data) : data;
}
