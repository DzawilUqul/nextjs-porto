import React from "react";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import Image from "next/image";
import { Project } from "@/types";
import TechBadge from "@/components/ui/TechBadge";

interface Props {
  project: Project;
}

const WorkItem: React.FC<Props> = ({ project }) => {
  return (
    <Link href={`/Contents/Work/${project.slug}`} className="group block h-full">
      <div className="relative aspect-[5/3] overflow-hidden rounded-2xl bg-slate-100 shadow-card">
        <span className="absolute top-4 left-4 z-10 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-xs font-semibold text-slate-700">
          {project.categories[0]}
        </span>
        <Image
          src={project.primaryImage}
          alt={project.title}
          fill
          priority
          quality={100}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 33vw"
        />
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-[17px] font-semibold text-foreground transition-colors duration-200 group-hover:text-violet-600">
            {project.title}
          </h3>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.technologies?.slice(0, 3).map((tech, i) => (
              <TechBadge key={i} tech={tech} />
            ))}
          </div>
        </div>

        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-slate-950 text-white -rotate-45 transition-all duration-500 group-hover:rotate-0 group-hover:bg-violet-600">
          <FiArrowUpRight className="text-lg" />
        </span>
      </div>
    </Link>
  );
};

export default WorkItem;