"use client";

import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import Img, { isImageSrc } from "@/components/ui/Img";
import { cn } from "@/lib/utils";

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface LightboxProps {
  images: LightboxImage[];
  /** Layout of the thumbnails. */
  className?: string;
  ratio?: string;
  /** Show the first picture large, above the others. */
  lead?: boolean;
  priority?: boolean;
}

const control =
  "grid h-12 w-12 place-items-center rounded-control bg-white/10 text-2xl text-white transition-colors hover:bg-white/25";

/** Thumbnails that open full size. Arrow keys move between pictures. */
export default function Lightbox({ images, className, ratio = "aspect-[16/10]", lead, priority }: LightboxProps) {
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const items = images.filter((i) => isImageSrc(i.src));
  if (items.length === 0) return null;

  const current = index === null ? null : items[index];
  const step = (by: number) =>
    setIndex((i) => (i === null ? i : (i + by + items.length) % items.length));

  return (
    <Dialog.Root open={index !== null} onOpenChange={(open) => !open && setIndex(null)}>
      <ul className={cn("grid gap-3", className)}>
        {items.map((image, i) => (
          <li key={image.src} className={cn(lead && i === 0 && "col-span-full")}>
            <button
              type="button"
              onClick={(e) => {
                opener.current = e.currentTarget;
                setIndex(i);
              }}
              className="group block w-full text-left"
              aria-label={`View larger: ${image.alt}`}
            >
              <span
                className={cn(
                  "relative block overflow-hidden rounded-swatch border bg-wash group-hover:border-violet-600",
                  ratio
                )}
              >
                <Img
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority={priority && i === 0}
                  sizes={lead && i === 0 ? "(max-width: 1024px) 100vw, 800px" : "(max-width: 640px) 50vw, 280px"}
                  className="object-cover"
                />
              </span>
              {image.caption && <span className="mt-1.5 block text-[15px] font-medium">{image.caption}</span>}
            </button>
          </li>
        ))}
      </ul>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-violet-950/95" />
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            opener.current?.focus();
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
          className="fixed inset-0 z-50 flex flex-col p-4 outline-none md:p-6"
        >
          <div className="flex items-center justify-between gap-4 text-white">
            <Dialog.Title className="text-base font-medium">
              {current?.alt}
              {items.length > 1 && index !== null && ` (${index + 1} of ${items.length})`}
            </Dialog.Title>
            <Dialog.Close className={control} aria-label="Close">
              <FiX aria-hidden="true" />
            </Dialog.Close>
          </div>
          <div className="relative my-4 flex-1">
            {current && <Img src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />}
          </div>
          {items.length > 1 && (
            <div className="flex justify-center gap-3">
              <button type="button" onClick={() => step(-1)} className={control} aria-label="Previous picture">
                <FiChevronLeft aria-hidden="true" />
              </button>
              <button type="button" onClick={() => step(1)} className={control} aria-label="Next picture">
                <FiChevronRight aria-hidden="true" />
              </button>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
