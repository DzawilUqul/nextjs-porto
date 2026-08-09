import React from "react";
import Link from "next/link";
import { schemas } from "@/lib/schemas";
import { cn } from "@/lib/utils";

interface SidebarNavProps {
  active?: string;
}

const groups: { title: string; keys: string[] }[] = [
  {
    title: "Content",
    keys: ["hero", "about", "services", "stats", "skills", "certificates", "contact", "site"],
  },
  {
    title: "Collections",
    keys: ["projects", "educations", "experiences", "certifications"],
  },
];

const SidebarNav: React.FC<SidebarNavProps> = ({ active }) => {
  return (
    <nav className="space-y-7">
      {groups.map((group) => (
        <div key={group.title}>
          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
            {group.title}
          </p>
          <ul className="space-y-0.5">
            {group.keys.map((key) => (
              <li key={key}>
                <Link
                  href={`/admin/${key}`}
                  className={cn(
                    "block rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    active === key
                      ? "bg-violet-600 text-white"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {schemas[key]?.title ?? key}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
};

export default SidebarNav;