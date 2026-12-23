"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FiArrowDown, FiArrowLeft, FiArrowUp, FiPlus, FiTrash2 } from "react-icons/fi";
import Article from "@/components/article/Article";
import Cover from "@/components/projects/Cover";
import Img, { isImageSrc } from "@/components/ui/Img";
import { saveSectionAction } from "@/lib/actions";
import { toArticle } from "@/lib/article";
import { schemas, type FieldDef, type SectionSchema } from "@/lib/schemas";
import { cleanSection, entryTitle, validateSection, type Problem } from "@/lib/validate";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";
import { EntryList, FieldEditor, IconButton, blankRecord, slugify } from "./fields";

type Rec = Record<string, unknown>;

interface SectionEditorProps {
  section: string;
  data: unknown;
  canSave: boolean;
}

/** Selecting an entry changes the address, so the browser's Back button closes it. */
const openEntry = (index: number | null, replace = false) => {
  const url = window.location.pathname + (index === null ? "" : `?item=${index}`);
  window.history[replace ? "replaceState" : "pushState"](null, "", url);
  window.scrollTo({ top: 0, behavior: "auto" });
};

// Storage can be full or blocked. Losing the draft is then better than losing the page.
const readDraft = (key: string) => {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
};
const storeDraft = (key: string, value: string | null) => {
  try {
    if (value === null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, value);
  } catch {}
};

export default function SectionEditor({ section, data, canSave }: SectionEditorProps) {
  const schema = schemas[section];
  const router = useRouter();
  const params = useSearchParams();

  const initial = useMemo(() => (schema.collection ? (Array.isArray(data) ? data : []) : (data ?? {})), [data, schema]);
  const [value, setValue] = useState<unknown>(initial);
  const [saved, setSaved] = useState<unknown>(initial);
  const [showProblems, setShowProblems] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  // Edits survive an ended session, a reload or the Back button.
  const draftKey = `admin-draft:${section}`;
  const [draft, setDraft] = useState<string | null>(null);
  const [removed, setRemoved] = useState<{ entry: Rec; index: number } | null>(null);
  const [saving, startSaving] = useTransition();

  const dirty = useMemo(() => JSON.stringify(value) !== JSON.stringify(saved), [value, saved]);
  const problems = useMemo(() => validateSection(schema, value), [schema, value]);

  const entries = (schema.collection ? value : []) as Rec[];
  const param = params.get("item");
  const selected = schema.article && param !== null && entries[Number(param)] ? Number(param) : null;

  const change = useCallback((next: unknown) => {
    setValue(next);
    setNotice(null);
    setDraft(null);
  }, []);

  useEffect(() => {
    const stored = readDraft(draftKey);
    if (stored && stored !== JSON.stringify(initial)) setDraft(stored);
    // Only on arrival. Later changes to the content must not bring an old draft back.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (dirty) storeDraft(draftKey, JSON.stringify(value));
  }, [dirty, draftKey, value]);

  const save = useCallback(() => {
    if (saving || !dirty) return;
    setRemoved(null);
    if (problems.length > 0) {
      setShowProblems(true);
      setNotice(null);
      return;
    }
    const sent = cleanSection(schema, value);
    setValue(sent);
    startSaving(async () => {
      try {
        const result = await saveSectionAction(section, sent);
        if (result.ok) {
          setSaved(sent);
          storeDraft(draftKey, null);
          setShowProblems(false);
          setNotice({ ok: true, text: "Saved. The site now shows this version." });
          router.refresh();
        } else {
          setNotice({ ok: false, text: `Not saved. ${result.error}` });
        }
      } catch {
        setNotice({ ok: false, text: "Not saved. Check your connection, then try again." });
      }
    });
  }, [dirty, draftKey, problems, router, saving, schema, section, value]);

  // Save with Cmd+S or Ctrl+S.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (canSave) save();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [canSave, save]);

  // Ask before leaving with unsaved changes, both for reloads and for links in the admin.
  useEffect(() => {
    if (!dirty) return;
    const onUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || link.target === "_blank" || e.metaKey || e.ctrlKey) return;
      if (link.origin === window.location.origin && link.pathname === window.location.pathname) return;
      if (!window.confirm("Leave without saving? Your changes will be lost.")) {
        e.preventDefault();
        e.stopPropagation();
      } else storeDraft(draftKey, null);
    };
    window.addEventListener("beforeunload", onUnload);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("beforeunload", onUnload);
      document.removeEventListener("click", onClick, true);
    };
  }, [dirty, draftKey]);

  const discard = () => {
    if (!window.confirm("Discard all unsaved changes in this section?")) return;
    if (selected !== null && (saved as Rec[]).length !== entries.length) openEntry(null, true);
    setValue(saved);
    storeDraft(draftKey, null);
    setShowProblems(false);
    setNotice(null);
    setRemoved(null);
  };

  const removeEntry = (index: number) => {
    setRemoved({ entry: entries[index], index });
    change(entries.filter((_, i) => i !== index));
    if (selected !== null) openEntry(null, true);
  };

  const undoRemove = () => {
    if (!removed) return;
    const next = [...entries];
    next.splice(removed.index, 0, removed.entry);
    change(next);
    setRemoved(null);
  };

  const visibleProblems = showProblems ? problems : [];

  return (
    <div className="pb-28">
      {draft && (
        <div role="status" className="mb-8 rounded-control border border-violet-300 bg-violet-50 p-4">
          <p className="font-semibold">You left this section with unsaved changes.</p>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => change(JSON.parse(draft))} className="btn btn-primary btn-sm">
              Bring them back
            </button>
            <button
              type="button"
              onClick={() => {
                storeDraft(draftKey, null);
                setDraft(null);
              }}
              className="btn btn-quiet btn-sm"
            >
              Delete them
            </button>
          </div>
        </div>
      )}
      {selected !== null ? (
        <EntryEditor
          key={selected}
          schema={schema}
          entry={entries[selected]}
          isNew={!(saved as Rec[]).some((e) => e.slug && e.slug === entries[selected].slug)}
          problems={visibleProblems.filter((p) => p.index === selected)}
          onChange={(entry) => change(entries.map((e, i) => (i === selected ? entry : e)))}
          onRemove={() => removeEntry(selected)}
        />
      ) : (
        <>
          <h1 className="title">{schema.title}</h1>
          <p className="mt-3 max-w-prose text-soft">{schema.description}</p>
          <div className="mt-8">
            {schema.article ? (
              <EntryIndex
                schema={schema}
                entries={entries}
                problems={visibleProblems}
                onChange={change}
                onRemove={removeEntry}
              />
            ) : schema.collection ? (
              <EntryList fields={schema.fields} items={entries} onChange={change} itemName={schema.itemName} />
            ) : (
              <Fields
                fields={schema.fields}
                record={value as Rec}
                problems={visibleProblems}
                onChange={(record) => change(record)}
              />
            )}
          </div>
        </>
      )}

      {/* Save bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t bg-white lg:left-64">
        <div className="mx-auto flex min-h-[4.5rem] max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 md:px-8">
          <div role="status" className="min-w-0 flex-1 text-base">
            {visibleProblems.length > 0 ? (
              <p className="font-medium text-red-700">
                Not saved. {visibleProblems[0].message}
                {visibleProblems[0].index !== undefined && schema.article && visibleProblems[0].index !== selected && (
                  <button
                    type="button"
                    className="link ml-2"
                    onClick={() => openEntry(visibleProblems[0].index as number)}
                  >
                    Open it
                  </button>
                )}
              </p>
            ) : removed ? (
              <p>
                Removed “{entryTitle(removed.entry, "untitled")}”.
                <button type="button" onClick={undoRemove} className="link ml-2">
                  Undo
                </button>
              </p>
            ) : notice && !(notice.ok && dirty) ? (
              <p className={cn("font-medium", notice.ok ? "text-emerald-700" : "text-red-700")}>{notice.text}</p>
            ) : !canSave ? (
              <p className="text-soft">Saving is off until storage is connected.</p>
            ) : (
              <p className={dirty ? "font-medium" : "text-soft"}>{dirty ? "Unsaved changes" : "Everything is saved"}</p>
            )}
          </div>
          <div className="flex gap-2">
            {dirty && (
              <button type="button" onClick={discard} disabled={saving} className="btn btn-quiet">
                Discard
              </button>
            )}
            <button type="button" onClick={save} disabled={!dirty || saving || !canSave} className="btn btn-primary">
              {saving ? "Saving…" : "Save changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Form ────────────────────────────────────────────────────

const HALF = new Set(["text", "url", "number", "select"]);

function Fields({
  fields,
  record,
  problems,
  onChange,
}: {
  fields: FieldDef[];
  record: Rec;
  problems: Problem[];
  onChange: (record: Rec) => void;
}) {
  const groups: { name?: string; fields: FieldDef[] }[] = [];
  for (const field of fields) {
    const last = groups[groups.length - 1];
    if (last && last.name === field.group) last.fields.push(field);
    else groups.push({ name: field.group, fields: [field] });
  }

  // Problem messages start with the entry's title, which is already on screen here.
  const errorFor = (key: string) => problems.find((p) => p.field === key)?.message.replace(/^.*?: /, "");

  return (
    <div>
      {groups.map((group, i) => (
        <section
          key={i}
          className={cn("grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-4 border-t py-8", group.name && "lg:grid-cols-[11rem_minmax(0,1fr)]")}
        >
          {group.name && <h2 className="heading">{group.name}</h2>}
          <div className="grid grid-cols-[minmax(0,1fr)] gap-x-5 gap-y-6 sm:grid-cols-2">
            {group.fields.map((field) => (
              <div key={field.key} className={cn((!HALF.has(field.type) || field.key === "title") && "sm:col-span-2")}>
                <FieldEditor
                  field={field}
                  value={record[field.key]}
                  error={errorFor(field.key)}
                  onChange={(v) => onChange({ ...record, [field.key]: v })}
                />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

// ── List of entries ─────────────────────────────────────────

function EntryIndex({
  schema,
  entries,
  problems,
  onChange,
  onRemove,
}: {
  schema: SectionSchema;
  entries: Rec[];
  problems: Problem[];
  onChange: (entries: Rec[]) => void;
  onRemove: (index: number) => void;
}) {
  const [query, setQuery] = useState("");
  const words = query.trim().toLowerCase();
  const subtitle = (entry: Rec) =>
    (schema.subtitle ?? [])
      .map((key) => (Array.isArray(entry[key]) ? (entry[key] as string[]).join(", ") : String(entry[key] ?? "")))
      .filter(Boolean)
      .join(". ");
  const rows = entries
    .map((entry, index) => ({ entry, index }))
    .filter(({ entry }) => !words || `${entryTitle(entry, "")} ${subtitle(entry)}`.toLowerCase().includes(words));

  const add = () => {
    onChange([blankRecord(schema.fields), ...entries]);
    openEntry(0);
  };
  const moveTo = (from: number, to: number) => {
    const next = [...entries];
    next.splice(to, 0, ...next.splice(from, 1));
    onChange(next);
  };

  return (
    <>
      <div className="flex flex-wrap gap-3">
        <input
          type="search"
          aria-label={`Search ${schema.title.toLowerCase()}`}
          placeholder={`Search ${entries.length} entries`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="field min-w-[12rem] flex-1"
        />
        <button type="button" onClick={add} className="btn btn-primary">
          <FiPlus aria-hidden="true" />
          New {schema.itemName}
        </button>
      </div>

      <ul className="mt-5 border-b">
        {rows.map(({ entry, index }) => {
          const title = entryTitle(entry, `Untitled ${schema.itemName}`);
          const image = String(entry.primaryImage ?? "");
          return (
            <li key={index} className="group relative flex items-center gap-4 border-t py-3 hover:bg-wash">
              {schema.article === "projects" ? (
                <Cover project={entry as unknown as Project} sizes="80px" className="hidden h-14 w-20 shrink-0 sm:block" />
              ) : (
                <span className="relative hidden h-14 w-20 shrink-0 overflow-hidden rounded-swatch border bg-wash sm:block">
                  {isImageSrc(image) && <Img src={image} alt="" fill sizes="80px" className="object-cover" />}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => openEntry(index)}
                  className="block max-w-full text-left text-lg font-bold leading-snug after:absolute after:inset-0 group-hover:text-violet-700"
                >
                  {title}
                </button>
                <p className="truncate text-[15px] text-soft">{subtitle(entry)}</p>
                {problems.some((p) => p.index === index) && (
                  <p className="text-[15px] font-medium text-red-700">Needs fixing before you can save</p>
                )}
              </div>
              <div className="relative z-10 flex shrink-0">
                {!words && (
                  <>
                    <IconButton label={`Move ${title} up`} disabled={index === 0} onClick={() => moveTo(index, index - 1)}>
                      <FiArrowUp aria-hidden="true" />
                    </IconButton>
                    <IconButton
                      label={`Move ${title} down`}
                      disabled={index === entries.length - 1}
                      onClick={() => moveTo(index, index + 1)}
                    >
                      <FiArrowDown aria-hidden="true" />
                    </IconButton>
                  </>
                )}
                <IconButton label={`Remove ${title}`} danger onClick={() => onRemove(index)}>
                  <FiTrash2 aria-hidden="true" />
                </IconButton>
              </div>
            </li>
          );
        })}
      </ul>
      {rows.length === 0 && (
        <p className="border-b py-10 text-soft">
          {words ? `Nothing matches “${query}”.` : `Nothing here yet. Add your first ${schema.itemName}.`}
        </p>
      )}
    </>
  );
}

// ── One entry ───────────────────────────────────────────────

function EntryEditor({
  schema,
  entry,
  isNew,
  problems,
  onChange,
  onRemove,
}: {
  schema: SectionSchema;
  entry: Rec;
  isNew: boolean;
  problems: Problem[];
  onChange: (entry: Rec) => void;
  onRemove: () => void;
}) {
  const [preview, setPreview] = useState(false);
  // The address follows the title until it is edited by hand. Published addresses never change on their own.
  const followTitle = useRef(isNew && (!entry.slug || entry.slug === slugify(String(entry.title ?? ""))));

  const update = (next: Rec) => {
    if (next.slug !== entry.slug) followTitle.current = false;
    else if (followTitle.current && next.title !== entry.title)
      next = { ...next, slug: slugify(String(next.title ?? "")) };
    onChange(next);
  };

  const tab = (on: boolean) =>
    cn(
      "min-h-[40px] rounded-control px-4 font-semibold transition-colors",
      on ? "bg-violet-600 text-white" : "text-soft hover:text-violet-700"
    );

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={() => openEntry(null)} className="link inline-flex min-h-[40px] items-center gap-2">
          <FiArrowLeft aria-hidden="true" />
          All {schema.title.toLowerCase()}
        </button>
        <div className="flex gap-1" role="group" aria-label="View">
          <button type="button" aria-pressed={!preview} onClick={() => setPreview(false)} className={tab(!preview)}>
            Edit
          </button>
          <button type="button" aria-pressed={preview} onClick={() => setPreview(true)} className={tab(preview)}>
            Preview
          </button>
        </div>
      </div>

      {preview && schema.article ? (
        <div className="-mx-5 mt-5 border-y md:-mx-8">
          <Article article={toArticle(schema.article, entry)} />
        </div>
      ) : (
        <>
          <h1 className="title mb-8 mt-4">{entryTitle(entry, `New ${schema.itemName}`)}</h1>
          <Fields fields={schema.fields} record={entry} problems={problems} onChange={update} />
          <div className="border-t py-8">
            <button type="button" onClick={onRemove} className="btn btn-danger">
              <FiTrash2 aria-hidden="true" />
              Remove this {schema.itemName}
            </button>
          </div>
        </>
      )}
    </>
  );
}
