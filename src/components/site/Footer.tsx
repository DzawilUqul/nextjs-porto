import Link from "next/link";
import type { SocialLink } from "@/types";
import Socials from "./Socials";
import Wordmark from "./Wordmark";

const links = [
  { name: "Works", href: "/works" },
  { name: "Journey", href: "/journey" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];

export default function Footer({ name, socials }: { name: string; socials: SocialLink[] }) {
  return (
    <footer className="bg-violet-950 text-violet-100">
      <div className="container flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div>
          <Wordmark name={name} className="text-white" />
          <p className="mt-3 text-[15px] text-violet-300">
            © {new Date().getFullYear()} {name}
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {links.map((l) => (
              <li key={l.name}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-[40px] items-center font-medium underline-offset-4 hover:underline"
                >
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Socials socials={socials} />
      </div>
    </footer>
  );
}
