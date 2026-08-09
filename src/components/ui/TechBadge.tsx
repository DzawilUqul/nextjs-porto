import { Technology } from "@/types";
import IconMapper from "./IconMapper";

interface TechBadgeProps {
  tech: Technology;
}

/**
 * A small pill / chip displaying a technology name with its icon.
 * Designed to be used in grids or flex-wrap layouts.
 */
export default function TechBadge({ tech }: TechBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-violet-100 text-violet-700 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors hover:bg-violet-200">
      <IconMapper name={tech.iconName} size={14} />
      {tech.name}
    </span>
  );
}
