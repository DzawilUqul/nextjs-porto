import React from "react";
import Link from "next/link";
import Logo from "./Logo";
import Socials from "./Socials";
import Container from "./ui/Container";
import type { SocialLink } from "@/types";

interface FooterProps {
  socials?: SocialLink[];
}

const Footer: React.FC<FooterProps> = ({ socials = [] }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-300 bg-white py-12">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex flex-col items-center md:items-start gap-2">
            <Logo />
            <p className="text-xs text-slate-400">
              Copyright © {year} — All rights reserved.
            </p>
          </div>

          <ul className="hidden md:flex items-center gap-7 text-sm text-slate-500">
            {[
              { name: "About", href: "/#about" },
              { name: "Journey", href: "/journey" },
              { name: "Works", href: "/works" },
              { name: "Contact", href: "/#contact" },
            ].map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="hover:text-violet-600 transition-colors">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <Socials
            socials={socials}
            containerStyles="flex items-center gap-3"
            iconStyles="text-base w-9 h-9 border border-slate-200 rounded-full text-slate-500 flex items-center justify-center hover:border-violet-500 hover:text-violet-600 transition-colors"
          />
        </div>
      </Container>
    </footer>
  );
};

export default Footer;