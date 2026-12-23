import Img, { isImageSrc } from "@/components/ui/Img";
import { KnitCover } from "@/components/knit/Knit";
import { motifFor } from "@/lib/motifs";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

interface CoverProps {
  project: Pick<Project, "slug" | "primaryImage" | "categories">;
  sizes: string;
  className?: string;
}

/** The project's picture, or its knitted swatch. Decorative: the title is always next to it. */
export default function Cover({ project, sizes, className }: CoverProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-swatch bg-wash", className)}>
      {isImageSrc(project.primaryImage) ? (
        <Img src={project.primaryImage} alt="" fill sizes={sizes} className="object-cover" />
      ) : (
        <KnitCover motif={motifFor(project.categories?.[0])} seed={project.slug} />
      )}
    </div>
  );
}
