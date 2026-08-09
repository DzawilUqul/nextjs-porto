import { cn } from "@/lib/utils";
import React from "react";

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}

/**
 * Semantic page section with consistent vertical rhythm.
 * Every section gets the same breathing room → easy to scan.
 */
export default function Section({ id, children, className, containerClassName }: SectionProps) {
  return (
    <section id={id} className={cn("py-20 lg:py-20", className)}>
      <div className={cn("container mx-auto", containerClassName)}>{children}</div>
    </section>
  );
}