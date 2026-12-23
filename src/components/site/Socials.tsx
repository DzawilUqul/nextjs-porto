import type { ReactNode } from "react";
import { FaEnvelope, FaGithub, FaInstagram, FaLink, FaLinkedin } from "react-icons/fa";
import type { SocialLink } from "@/types";
import { cn } from "@/lib/utils";

const known: { test: RegExp; name: string; icon: ReactNode }[] = [
  { test: /github/i, name: "GitHub", icon: <FaGithub /> },
  { test: /linkedin/i, name: "LinkedIn", icon: <FaLinkedin /> },
  { test: /instagram/i, name: "Instagram", icon: <FaInstagram /> },
  { test: /^mailto:|envelope/i, name: "Email", icon: <FaEnvelope /> },
];

/** Social links with their names, so nobody has to guess an icon. */
export default function Socials({ socials, className }: { socials: SocialLink[]; className?: string }) {
  const items = socials.filter((s) => s.path?.trim());
  if (items.length === 0) return null;
  return (
    <ul className={cn("flex flex-wrap gap-x-6 gap-y-1", className)}>
      {items.map((item) => {
        const match = known.find((k) => k.test.test(item.path) || k.test.test(item.icon ?? ""));
        return (
          <li key={item.path}>
            <a
              href={item.path}
              {...(item.path.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex min-h-[40px] items-center gap-2 font-medium underline-offset-4 hover:underline"
            >
              <span aria-hidden="true">{match?.icon ?? <FaLink />}</span>
              {match?.name ?? item.path.replace(/^https?:\/\/(www\.)?/, "")}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
