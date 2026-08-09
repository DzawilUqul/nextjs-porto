"use client";
import React from "react";
import { usePathname } from "next/navigation";
import { Link as ScrollLink } from "react-scroll";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface NavLinkItem {
  name: string;
  scrollTarget?: string;
  href: string;
}

const links: NavLinkItem[] = [
  { name: "Home", scrollTarget: "home", href: "/" },
  { name: "About", scrollTarget: "about", href: "/#about" },
  { name: "Journey", scrollTarget: "journey", href: "/journey" },
  { name: "Works", scrollTarget: "works", href: "/#works" },
  { name: "Contact", scrollTarget: "contact", href: "/#contact" },
];

interface NavProps {
  containerStyles?: string;
  listStyles?: string;
  linkStyles?: string;
  closeNav?: () => void;
}

const Nav: React.FC<NavProps> = ({ containerStyles, listStyles, linkStyles, closeNav }) => {
  const pathname = usePathname();

  return (
    <nav className={containerStyles}>
      <ul className={listStyles}>
        {links.map((link, index) => {
          const isHomePage = pathname === "/";
          const canScroll = isHomePage && !!link.scrollTarget;

          return (
            <li key={index}>
              {canScroll ? (
                <ScrollLink
                  to={link.scrollTarget as string}
                  smooth={true}
                  duration={700}
                  offset={-72}
                  className={cn("cursor-pointer", linkStyles)}
                  onClick={closeNav}
                >
                  {link.name}
                </ScrollLink>
              ) : (
                <Link href={link.href} className={linkStyles} onClick={closeNav}>
                  {link.name}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Nav;