"use client";

import React from "react";
import type { FieldDef } from "@/lib/schemas";
import { FiChevronDown, FiChevronUp, FiPlus, FiTrash2 } from "react-icons/fi";
import { cn } from "@/lib/utils";

// ── Small building blocks ───────────────────────────────────

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10";

const labelClass = "mb-1.5 block text-xs font-semibold text-slate-600";

/** Blank value per field type (used when creating new items). */
export function blankValue(field: FieldDef): unknown {
  switch (field.type) {
    case "number":
      return 0;
    case "list":
      return [];
    case "object":
      return Object.fromEntries(
        (field.fields ?? []).map((f) => [f.key, blankValue(f)])
      );
    case "array":
      return [];
    default:
      return "";
  }
}

interface FieldProps {
  field: FieldDef;
  value: unknown;
  onChange: (value: unknown) => void;
}

/** Generic single-field editor (text, number, list, object, array). */
export function FieldEditor({ field, value, onChange }: FieldProps) {
  switch (field.type) {
    case "object":
      return <ObjectField field={field} value={value ?? {}} onChange={onChange} />;
    case "array":
      return <ArrayField field={field} value={value ?? []} onChange={onChange} />;
    default:
      return <SimpleField field={field} value={value} onChange={onChange} />;
  }
}

function SimpleField({ field, value, onChange }: FieldProps) {
  const stringValue = value == null ? "" : String(value);

  if (field.type === "number") {
    return (
      <div>
        <label className={labelClass}>{field.label}</label>
        <input
          type="number"
          className={inputClass}
          value={stringValue}
          onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))}
        />
      </div>
    );
  }

  if (field.type === "textarea") {
    return (
      <div>
        <label className={labelClass}>{field.label}</label>
        <textarea
          className={cn(inputClass, "min-h-[110px] resize-y")}
          placeholder={field.placeholder}
          value={stringValue}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    );
  }

  if (field.type === "list") {
    const listValue = Array.isArray(value) ? value : value ? String(value).split("\n") : [];
    return (
      <div>
        <label className={labelClass}>{field.label}</label>
        <textarea
          className={cn(inputClass, "min-h-[110px] resize-y")}
          placeholder={"One per line" + (field.options ? `  ·  allowed: ${field.options.join(", ")}` : "")}
          value={listValue.join("\n")}
          onChange={(e) =>
            onChange(
              e.target.value
                .split("\n")
                .map((l) => l.trim())
                .filter(Boolean)
            )
          }
        />
        {field.options && (
          <p className="mt-1 text-[11px] text-slate-400">
            Allowed values:{" "}
            {field.options.map((o) => (
              <span key={o} className="inline-block rounded bg-slate-100 px-1.5 py-0.5 mr-1">
                {o}
              </span>
            ))}
          </p>
        )}
      </div>
    );
  }

  return (
    <div>
      <label className={labelClass}>{field.label}</label>
      <input
        type="text"
        className={inputClass}
        placeholder={field.placeholder}
        value={stringValue}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function ObjectField({ field, value, onChange }: FieldProps) {
  const record =
    value && typeof value === "object" ? (value as Record<string, unknown>) : {};

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-3">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
        {field.label}
      </p>
      {(field.fields ?? []).map((sub) => (
        <FieldEditor
          key={sub.key}
          field={sub}
          value={record[sub.key]}
          onChange={(v) => onChange({ ...record, [sub.key]: v })}
        />
      ))}
    </div>
  );
}

function ArrayField({ field, value, onChange }: FieldProps) {
  const items = Array.isArray(value) ? (value as Record<string, unknown>[]) : [];
  const itemFields = field.itemFields ?? [];

  const patchItem = (index: number, patch: Record<string, unknown>) => {
    const next = items.map((item, i) => (i === index ? { ...item, ...patch } : item));
    onChange(next);
  };

  const moveItem = (index: number, dir: -1 | 1) => {
    const next = [...items];
    const [item] = next.splice(index, 1);
    next.splice(index + dir, 0, item);
    onChange(next);
  };

  return (
    <div className="rounded-xl border border-slate-200 p-4 space-y-3">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
        {field.label}
      </p>
      {items.length === 0 && (
        <p className="text-xs text-slate-400">No items yet — click “Add item”.</p>
      )}
      {items.map((item, index) => (
        <div key={index} className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Item {index + 1}</span>
            <div className="flex items-center gap-1">
              <IconButton label="Move up" disabled={index === 0} onClick={() => moveItem(index, -1)}>
                <FiChevronUp />
              </IconButton>
              <IconButton label="Move down" disabled={index === items.length - 1} onClick={() => moveItem(index, 1)}>
                <FiChevronDown />
              </IconButton>
              <IconButton label="Delete item" onClick={() => onChange(items.filter((_, i) => i !== index))}>
                <FiTrash2 />
              </IconButton>
            </div>
          </div>
          {itemFields.map((f) => (
            <FieldEditor
              key={f.key}
              field={f}
              value={item[f.key]}
              onChange={(v) => patchItem(index, { [f.key]: v })}
            />
          ))}
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...items, Object.fromEntries(itemFields.map((f) => [f.key, blankValue(f)]))])}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5",
          "text-xs font-semibold text-violet-700 hover:bg-violet-100 transition-colors"
        )}
      >
        <FiPlus /> Add item
      </button>
    </div>
  );
}

function IconButton({
  children,
  onClick,
  label,
  disabled,
}: {
  children: React.ReactNode;
  onClick: () => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className="grid h-7 w-7 place-items-center rounded-md border border-slate-200 text-slate-500 transition-colors hover:border-violet-400 hover:text-violet-600 disabled:opacity-30"
    >
      {children}
    </button>
  );
}