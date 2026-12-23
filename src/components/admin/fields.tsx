"use client";

import { useId, type ReactNode } from "react";
import { FiArrowDown, FiArrowUp, FiPlus, FiTrash2 } from "react-icons/fi";
import IconMapper, { iconNames } from "@/components/ui/IconMapper";
import Img, { isImageSrc } from "@/components/ui/Img";
import type { FieldDef } from "@/lib/schemas";
import type { Technology } from "@/types";
import { cn } from "@/lib/utils";
import AssetPicker from "./AssetPicker";

type Rec = Record<string, unknown>;

/** Starting value for each kind of field. */
export function blankValue(field: FieldDef): unknown {
  switch (field.type) {
    case "number":
      return 0;
    case "boolean":
      return false;
    case "tags":
    case "list":
    case "tools":
    case "images":
    case "array":
      return [];
    case "object":
      return blankRecord(field.fields ?? []);
    default:
      return "";
  }
}

export const blankRecord = (fields: FieldDef[]): Rec =>
  Object.fromEntries(fields.map((f) => [f.key, blankValue(f)]));

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60)
    .replace(/-$/, "");

const strings = (value: unknown): string[] =>
  Array.isArray(value) ? value.map((v) => String(v ?? "")) : value ? String(value).split("\n") : [];

function move<T>(items: T[], from: number, to: number): T[] {
  const next = [...items];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
}

// ── Shared pieces ───────────────────────────────────────────

export function IconButton({
  label,
  children,
  danger,
  ...props
}: { label: string; children: ReactNode; danger?: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      {...props}
      className={cn(
        "grid h-9 w-9 shrink-0 place-items-center rounded-control text-soft transition-colors disabled:opacity-30",
        danger ? "hover:bg-red-50 hover:text-red-700" : "hover:bg-violet-100 hover:text-violet-800"
      )}
    >
      {children}
    </button>
  );
}

function RowTools({
  index,
  count,
  name,
  onMove,
  onRemove,
}: {
  index: number;
  count: number;
  name: string;
  onMove: (to: number) => void;
  onRemove: () => void;
}) {
  return (
    <div className="flex shrink-0">
      <IconButton label={`Move ${name} up`} disabled={index === 0} onClick={() => onMove(index - 1)}>
        <FiArrowUp aria-hidden="true" />
      </IconButton>
      <IconButton label={`Move ${name} down`} disabled={index === count - 1} onClick={() => onMove(index + 1)}>
        <FiArrowDown aria-hidden="true" />
      </IconButton>
      <IconButton label={`Remove ${name}`} danger onClick={onRemove}>
        <FiTrash2 aria-hidden="true" />
      </IconButton>
    </div>
  );
}

function AddButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="btn btn-quiet btn-sm">
      <FiPlus aria-hidden="true" />
      {children}
    </button>
  );
}

const Help = ({ id, children }: { id?: string; children: ReactNode }) => (
  <p id={id} className="mt-1.5 text-[15px] leading-snug text-soft">
    {children}
  </p>
);

/** Fields made of several controls are grouped, so each keeps its context when read aloud. */
function Group({ field, children }: { field: FieldDef; children: ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="field-label">{field.label}</legend>
      {field.help && <p className="-mt-0.5 mb-3 text-[15px] leading-snug text-soft">{field.help}</p>}
      {children}
    </fieldset>
  );
}

// ── Field editor ────────────────────────────────────────────

export interface FieldProps {
  field: FieldDef;
  value: unknown;
  onChange: (value: unknown) => void;
  error?: string;
  /** The label is already visible above, for example in the first row. */
  hideLabel?: boolean;
}

export function FieldEditor(props: FieldProps) {
  switch (props.field.type) {
    case "boolean":
      return <BooleanField {...props} />;
    case "tags":
      return <TagsField {...props} />;
    case "list":
      return <ListField {...props} />;
    case "tools":
      return <ToolsField {...props} />;
    case "image":
      return <ImageField {...props} />;
    case "images":
      return <ImagesField {...props} />;
    case "object":
      return <ObjectField {...props} />;
    case "array":
      return <ArrayField {...props} />;
    default:
      return <InputField {...props} />;
  }
}

function InputField({ field, value, onChange, error, hideLabel }: FieldProps) {
  const id = useId();
  const text = value === undefined || value === null ? "" : String(value);
  const describedBy = [error && `${id}-error`, field.help && `${id}-help`].filter(Boolean).join(" ") || undefined;
  const shared = {
    id,
    value: text,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    "aria-required": field.required,
    className: "field",
  };

  let control: ReactNode;
  if (field.type === "textarea") {
    const lines = text.split("\n").reduce((n, line) => n + Math.max(1, Math.ceil(line.length / 85)), 0);
    const rows = Math.min(16, Math.max(3, lines));
    control = (
      <textarea
        {...shared}
        rows={rows}
        placeholder={field.placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="field resize-y leading-relaxed"
      />
    );
  } else if (field.type === "select") {
    const options = field.options ?? [];
    control = (
      <select {...shared} onChange={(e) => onChange(e.target.value)}>
        <option value="">None</option>
        {(text && !options.includes(text) ? [text, ...options] : options).map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    );
  } else if (field.type === "slug") {
    control = (
      <div className="flex items-center rounded-control border border-zinc-300 focus-within:border-violet-600 focus-within:ring-2 focus-within:ring-violet-600/20">
        <span className="shrink-0 pl-3.5 text-soft">{field.placeholder}</span>
        <input
          {...shared}
          type="text"
          spellCheck={false}
          onChange={(e) => onChange(e.target.value.replace(/\s+/g, "-"))}
          className="min-w-0 flex-1 rounded-control bg-transparent py-2.5 pl-0.5 pr-3.5 text-base outline-none"
        />
      </div>
    );
  } else if (field.type === "number") {
    control = (
      <input
        {...shared}
        type="number"
        onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))}
      />
    );
  } else {
    control = (
      <input
        {...shared}
        type="text"
        inputMode={field.type === "url" ? "url" : undefined}
        spellCheck={field.type === "url" ? false : undefined}
        placeholder={field.placeholder ?? (field.type === "url" ? "https://" : undefined)}
        onChange={(e) => onChange(e.target.value)}
      />
    );
  }

  return (
    <div>
      <label htmlFor={id} className={hideLabel ? "sr-only" : "field-label"}>
        {field.label}
        {!field.required && <span className="font-normal text-faint"> (optional)</span>}
      </label>
      {control}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[15px] font-medium text-red-700">
          {error}
        </p>
      )}
      {field.help && <Help id={`${id}-help`}>{field.help}</Help>}
    </div>
  );
}

function BooleanField({ field, value, onChange }: FieldProps) {
  const id = useId();
  return (
    <div className="flex gap-3">
      <input
        id={id}
        type="checkbox"
        checked={Boolean(value)}
        onChange={(e) => onChange(e.target.checked)}
        aria-describedby={field.help ? `${id}-help` : undefined}
        className="mt-1 h-5 w-5 shrink-0 accent-violet-600"
      />
      <div>
        <label htmlFor={id} className="font-semibold">
          {field.label}
        </label>
        {field.help && <Help id={`${id}-help`}>{field.help}</Help>}
      </div>
    </div>
  );
}

function TagsField({ field, value, onChange }: FieldProps) {
  const chosen = strings(value);
  // Keep values that are no longer on the list visible, so they can be removed.
  const options = [...chosen, ...(field.options ?? []).filter((o) => !chosen.includes(o))];
  return (
    <Group field={field}>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const on = chosen.includes(option);
          return (
            <button
              key={option}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(on ? chosen.filter((c) => c !== option) : [...chosen, option])}
              className={cn(
                "min-h-[40px] rounded-control border px-3.5 text-base font-medium transition-colors",
                on
                  ? "border-violet-600 bg-violet-600 text-white"
                  : "border-zinc-300 bg-white hover:border-violet-600 hover:text-violet-700"
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
    </Group>
  );
}

function ListField({ field, value, onChange }: FieldProps) {
  const items = strings(value);
  const update = (index: number, text: string) => onChange(items.map((item, i) => (i === index ? text : item)));
  return (
    <Group field={field}>
      <ul className="space-y-2">
        {items.map((item, index) => {
          const name = `${field.label}, number ${index + 1}`;
          return (
            <li key={index} className={cn("flex gap-1", field.multiline ? "items-start" : "items-center")}>
              {field.multiline ? (
                <textarea
                  aria-label={name}
                  value={item}
                  rows={Math.max(3, Math.ceil(item.length / 75) + 1)}
                  onChange={(e) => update(index, e.target.value)}
                  className="field resize-y leading-relaxed"
                />
              ) : (
                <input
                  aria-label={name}
                  value={item}
                  onChange={(e) => update(index, e.target.value)}
                  className="field"
                />
              )}
              <RowTools
                index={index}
                count={items.length}
                name={name}
                onMove={(to) => onChange(move(items, index, to))}
                onRemove={() => onChange(items.filter((_, i) => i !== index))}
              />
            </li>
          );
        })}
      </ul>
      <div className={cn(items.length > 0 && "mt-3")}>
        <AddButton onClick={() => onChange([...items, ""])}>Add</AddButton>
      </div>
    </Group>
  );
}

function ToolsField({ field, value, onChange }: FieldProps) {
  const items = (Array.isArray(value) ? value : []) as Technology[];
  const patch = (index: number, change: Partial<Technology>) =>
    onChange(items.map((item, i) => (i === index ? { ...item, ...change } : item)));
  return (
    <Group field={field}>
      <ul className="space-y-2">
        {items.map((tool, index) => (
          <li key={index} className="flex flex-wrap items-center gap-2 pb-3 sm:flex-nowrap sm:pb-0">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-violet-100 text-violet-800">
              <IconMapper name={tool.iconName} size={18} />
            </span>
            <input
              aria-label={`Tool ${index + 1}, name`}
              placeholder="Name"
              value={tool.name ?? ""}
              onChange={(e) => patch(index, { name: e.target.value })}
              className="field w-0 min-w-0 flex-1"
            />
            <select
              aria-label={`Tool ${index + 1}, icon`}
              value={tool.iconName ?? ""}
              onChange={(e) => patch(index, { iconName: e.target.value })}
              className="field order-last ml-12 w-[calc(100%-3rem)] sm:order-none sm:ml-0 sm:w-full sm:max-w-[13rem]"
            >
              <option value="">Default icon</option>
              {(tool.iconName && !iconNames.includes(tool.iconName) ? [tool.iconName, ...iconNames] : iconNames).map(
                (name) => (
                  <option key={name} value={name}>
                    {name.replace(/^(Si|Fa)/, "")}
                  </option>
                )
              )}
            </select>
            <RowTools
              index={index}
              count={items.length}
              name={tool.name || `tool ${index + 1}`}
              onMove={(to) => onChange(move(items, index, to))}
              onRemove={() => onChange(items.filter((_, i) => i !== index))}
            />
          </li>
        ))}
      </ul>
      <div className={cn(items.length > 0 && "mt-3")}>
        <AddButton onClick={() => onChange([...items, { name: "", iconName: "" }])}>Add tool</AddButton>
      </div>
    </Group>
  );
}

function Thumb({ src }: { src: string }) {
  return (
    <span className="relative block h-14 w-20 shrink-0 overflow-hidden rounded-swatch border bg-wash">
      {isImageSrc(src) && <Img key={src} src={src} alt="" fill sizes="80px" className="object-contain" />}
    </span>
  );
}

function ImageField({ field, value, onChange, error }: FieldProps) {
  const id = useId();
  const src = typeof value === "string" ? value : "";
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {field.label}
        {!field.required && <span className="font-normal text-faint"> (optional)</span>}
      </label>
      <div className="flex items-center gap-2">
        <Thumb src={src} />
        <input
          id={id}
          value={src}
          spellCheck={false}
          placeholder="/assets/… or https://…"
          onChange={(e) => onChange(e.target.value.trim())}
          aria-invalid={error ? true : undefined}
          aria-describedby={field.help ? `${id}-help` : undefined}
          className="field"
        />
        <AssetPicker label="Choose" onPick={onChange} />
      </div>
      {error && <p className="mt-1.5 text-[15px] font-medium text-red-700">{error}</p>}
      {field.help && <Help id={`${id}-help`}>{field.help}</Help>}
    </div>
  );
}

function ImagesField({ field, value, onChange }: FieldProps) {
  const items = strings(value);
  return (
    <Group field={field}>
      <ul className="space-y-2">
        {items.map((src, index) => (
          <li key={index} className="flex items-center gap-2">
            <Thumb src={src} />
            <input
              aria-label={`${field.label}, picture ${index + 1}`}
              value={src}
              spellCheck={false}
              placeholder="/assets/… or https://…"
              onChange={(e) => onChange(items.map((item, i) => (i === index ? e.target.value.trim() : item)))}
              className="field"
            />
            <RowTools
              index={index}
              count={items.length}
              name={`picture ${index + 1}`}
              onMove={(to) => onChange(move(items, index, to))}
              onRemove={() => onChange(items.filter((_, i) => i !== index))}
            />
          </li>
        ))}
      </ul>
      <div className={cn("flex flex-wrap gap-2", items.length > 0 && "mt-3")}>
        <AssetPicker label="Choose a picture" onPick={(src) => onChange([...items, src])} />
        <AddButton onClick={() => onChange([...items, ""])}>Add by address</AddButton>
      </div>
    </Group>
  );
}

function ObjectField({ field, value, onChange }: FieldProps) {
  const record = (value && typeof value === "object" ? value : {}) as Rec;
  return (
    <Group field={field}>
      <div className="grid gap-4 sm:grid-cols-2">
        {(field.fields ?? []).map((sub) => (
          <FieldEditor
            key={sub.key}
            field={sub}
            value={record[sub.key]}
            onChange={(v) => onChange({ ...record, [sub.key]: v })}
          />
        ))}
      </div>
    </Group>
  );
}

const isShort = (f: FieldDef) => ["text", "number", "select", "url", "slug"].includes(f.type);

/** Entries of an array, edited in place. Also used for small collections. */
export function EntryList({
  fields,
  items,
  onChange,
  itemName = "entry",
}: {
  fields: FieldDef[];
  items: Rec[];
  onChange: (items: Rec[]) => void;
  itemName?: string;
}) {
  // One or two short fields fit on a line. Longer entries get their own block.
  const compact = fields.length <= 3 && fields.every(isShort);
  return (
    <>
      <ul className={cn(compact ? "space-y-3" : "space-y-6")}>
        {items.map((item, index) => {
          const name = `${itemName} ${index + 1}`;
          const tools = (
            <RowTools
              index={index}
              count={items.length}
              name={name}
              onMove={(to) => onChange(move(items, index, to))}
              onRemove={() => onChange(items.filter((_, i) => i !== index))}
            />
          );
          const editors = fields.map((f) => (
            <FieldEditor
              key={f.key}
              field={f}
              hideLabel={compact && index > 0}
              value={item?.[f.key]}
              onChange={(v) => onChange(items.map((it, i) => (i === index ? { ...it, [f.key]: v } : it)))}
            />
          ));
          return compact ? (
            <li key={index} className="flex items-end gap-2">
              <div
                className="grid min-w-0 flex-1 gap-3"
                style={{ gridTemplateColumns: `repeat(${fields.length}, minmax(0, 1fr))` }}
              >
                {editors}
              </div>
              <div className="pb-1">{tools}</div>
            </li>
          ) : (
            <li key={index} className="rounded-control border border-zinc-300">
              <div className="flex items-center justify-between gap-4 border-b bg-wash py-1 pl-4 pr-1">
                <p className="truncate font-semibold first-letter:uppercase">
                  {String(item?.title || item?.name || "").trim() || name}
                </p>
                {tools}
              </div>
              <div className="space-y-5 p-4">{editors}</div>
            </li>
          );
        })}
      </ul>
      <div className={cn(items.length > 0 && "mt-4")}>
        <AddButton onClick={() => onChange([...items, blankRecord(fields)])}>Add {itemName}</AddButton>
      </div>
    </>
  );
}

function ArrayField({ field, value, onChange, error }: FieldProps) {
  return (
    <Group field={field}>
      {error && <p className="mb-3 text-[15px] font-medium text-red-700">{error}</p>}
      <EntryList
        fields={field.fields ?? []}
        items={(Array.isArray(value) ? value : []) as Rec[]}
        onChange={onChange}
        itemName={field.itemName}
      />
    </Group>
  );
}
