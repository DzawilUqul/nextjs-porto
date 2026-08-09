"use client";
import { Education, WorkExperience, Certification } from "@/types";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FiArrowUpRight } from "react-icons/fi";

interface CardProps {
  data: Education | WorkExperience | Certification;
  type: "experience" | "education" | "skills";
  isLast?: boolean;
}

const Card: React.FC<CardProps> = ({ data, type, isLast = false }) => {
  const duration =
    type === "education" || type === "experience"
      ? (data as Education | WorkExperience).period
      : (data as Certification).date;

  const program = data.title;
  const description = data.description;
  const image = data.primaryImage;
  const title =
    type === "education"
      ? (data as Education).institution
      : type === "experience"
        ? (data as WorkExperience).company
        : (data as Certification).issuer;

  const segment = type === "skills" ? "Skill" : type === "education" ? "Education" : "Experience";
  const href = `/Contents/Journey/${segment}/${data.slug}`;

  return (
    <div className="relative flex gap-5 lg:gap-7">
      {/* Timeline rail (desktop) */}
      <div className="hidden lg:flex flex-col items-center pt-2">
        <span className="h-3.5 w-3.5 rounded-full border-[3px] border-violet-500 bg-white ring-4 ring-violet-100" />
        {!isLast && <span className="w-px flex-1 bg-slate-200 my-1.5" />}
      </div>

      {/* Card body */}
      <div className="group flex-1 rounded-2xl border border-slate-300/80 bg-slate-50/80 p-6 lg:p-7 shadow-card
        transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-200
        hover:shadow-[0_18px_40px_-16px_rgba(124,58,237,0.3)]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
            {duration}
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            {segment}
          </span>
        </div>

        <div className="flex items-start gap-5">
          {/* Thumb */}
          <div className="relative hidden sm:block w-60 h-40 rounded-xl overflow-hidden bg-slate-100 shrink-0">
            {image && (
              <Image
                src={image}
                fill
                alt=""
                className="object-cover"
                sizes="80px"
              />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-[15px] font-bold text-foreground">{title}</h3>
            <p className="mt-0.5 text-sm font-medium text-violet-600">{program}</p>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-500 line-clamp-3">
              {description}
            </p>

            <Link
              href={href}
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-violet-600
                hover:text-violet-700 transition-colors"
            >
              Read more
              <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;