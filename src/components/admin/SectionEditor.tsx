"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { FiCheckCircle, FiSave, FiX } from "react-icons/fi";
import { schemas } from "@/lib/schemas";
import { saveSectionAction } from "@/lib/actions";
import { FieldEditor, blankValue } from "./fields";
import { cn } from "@/lib/utils";

interface SectionEditorProps {
  section: string;
  data: unknown;
}

/** Generic editor for any section — single object or collection. */
export default function SectionEditor({ section, data }: SectionEditorProps) {
  const schema = schemas[section];
  const router = useRouter();
  const [value, setValue] = useState<unknown>(() =>
    schema.collection ? structuredClone(Array.isArray(data) ? data : []) : structuredClone(data ?? {})
  );
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  if (!schema) {
    return <p className="text-red-500">Unknown section &quot;{section}&quot;.</p>;
  }

  const items = Array.isArray(value) ? value : [];
  const single = !schema.collection;

  const save = () => {
    setFeedback(null);
    startTransition(async () => {
      const result = await saveSectionAction(section, value);
      setFeedback(
        result.ok
          ? { ok: true, message: "Saved. Public pages have been updated." }
          : { ok: false, message: result.error ?? "Failed to save." }
      );
      if (result.ok) {
        router.refresh();
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Section intro */}
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600">
            Editing
          </p>
          <h1 className="mt-1 text-2xl font-bold text-foreground">{schema.title}</h1>
          <p className="mt-1 text-sm text-slate-500">{schema.description}</p>
        </div>
        <button onClick={save} disabled={isPending} className="btn btn-accent">
          {isPending ? "Saving…" : "Save changes"}
          {!isPending && <FiSave />}
        </button>
      </div>

      {/* Feedback */}
      {feedback && (
        <div
          className={cn(
            "flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium",
            feedback.ok
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-red-200 bg-red-50 text-red-700"
          )}
        >
          {feedback.ok ? <FiCheckCircle /> : <FiX />}
          {feedback.message}
        </div>
      )}

      {/* Single-object sections */}
      {single ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          {schema.fields.map((field) => (
            <FieldEditor
              key={field.key}
              field={field}
              value={(value as Record<string, unknown>)[field.key]}
              onChange={(v) =>
                setValue({ ...(value as Record<string, unknown>), [field.key]: v })
              }
            />
          ))}
        </div>
      ) : (
        /* Collection sections */
        <div className="space-y-4">
          {items.map((item, index) => {
            const record = item as Record<string, unknown>;
            const title = String(record.title ?? record.name ?? record.slug ?? record.label ?? `Item ${index + 1}`);
            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <p className="font-semibold text-foreground">
                    <span className="mr-2 inline-block rounded-md bg-violet-50 px-2 py-0.5 text-xs font-bold text-violet-700">
                      {index + 1}
                    </span>
                    {title}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setValue(items.filter((_, i) => i !== index))
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-600"
                  >
                    <FiX /> Delete
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {schema.fields.map((field) => (
                    <div key={field.key} className={field.type === "textarea" || field.type === "list" || field.type === "object" || field.type === "array" ? "lg:col-span-2" : ""}>
                      <FieldEditor
                        field={field}
                        value={record[field.key]}
                        onChange={(v) =>
                          setValue(
                            items.map((it, i) =>
                              i === index ? { ...(it as Record<string, unknown>), [field.key]: v } : it
                            )
                          )
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          <button
            type="button"
            onClick={() =>
              setValue([
                ...items,
                Object.fromEntries(schema.collection ? schema.fields.map((f) => [f.key, blankValue(f)]) : []),
              ])
            }
            className="inline-flex items-center gap-2 rounded-xl border-2 border-dashed border-slate-300 px-5 py-3 text-sm font-semibold text-slate-500 transition-colors hover:border-violet-400 hover:text-violet-600"
          >
            + Add new item
          </button>
        </div>
      )}
    </div>
  );
}