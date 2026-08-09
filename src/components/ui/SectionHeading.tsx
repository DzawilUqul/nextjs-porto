import { cn } from "@/lib/utils";
import React from "react";

interface SectionHeadingProps {
  kicker: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * The "point of interest" device for every section:
 * a small uppercase kicker (e.g. "01 — What I do"),
 * a large heading, and an optional supporting line.
 */
export default function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 lg:mb-16 max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p className="kicker mb-3">
        <span className="h-px w-8 bg-violet-600 inline-block" />
        {kicker}
        {align === "center" && <span className="h-px w-8 bg-violet-600 inline-block" />}
      </p>
      <h2 className="h2">{title}</h2>
      {description && <p className="mt-4 text-muted-foreground leading-relaxed">{description}</p>}
    </div>
  );
}