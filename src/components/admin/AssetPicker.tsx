"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { FiX } from "react-icons/fi";
import Img from "@/components/ui/Img";
import assets from "@/data/assets.json";

interface AssetPickerProps {
  onPick: (src: string) => void;
  label: string;
}

/** Choose a picture that is already in public/assets. */
export default function AssetPicker({ onPick, label }: AssetPickerProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const shown = (assets as string[]).filter((a) => a.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger type="button" className="btn btn-quiet btn-sm shrink-0">
        {label}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-violet-950/60" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-4 bottom-4 top-4 z-50 mx-auto flex max-w-4xl flex-col rounded-control bg-white outline-none md:bottom-10 md:top-10"
        >
          <div className="flex items-center justify-between gap-4 border-b px-5 py-3">
            <Dialog.Title className="heading">Choose a picture</Dialog.Title>
            <Dialog.Close className="grid h-11 w-11 place-items-center text-xl" aria-label="Close">
              <FiX aria-hidden="true" />
            </Dialog.Close>
          </div>
          <div className="border-b px-5 py-3">
            <input
              type="search"
              aria-label="Search by file name"
              placeholder="Search by file name"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="field"
            />
          </div>
          <ul className="grid flex-1 auto-rows-min grid-cols-2 gap-4 overflow-y-auto p-5 sm:grid-cols-3 md:grid-cols-4">
            {shown.map((src) => (
              <li key={src}>
                <button
                  type="button"
                  onClick={() => {
                    onPick(src);
                    setOpen(false);
                  }}
                  className="group block w-full text-left"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-swatch border bg-wash group-hover:border-violet-600">
                    <Img src={src} alt="" fill sizes="200px" className="object-contain" />
                  </span>
                  <span className="mt-1 block truncate text-[15px]" title={src}>
                    {src.split("/").pop()}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {shown.length === 0 && <p className="px-5 pb-8 text-soft">No file name contains “{query}”.</p>}
          <p className="border-t px-5 py-3 text-[15px] text-soft">
            To add a picture, put the file in public/assets and deploy, or paste a web address in the field.
          </p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
