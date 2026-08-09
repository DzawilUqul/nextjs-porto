"use client";
import React, { useEffect, useState } from "react";
import Logo from "./Logo";
import Nav from "./Nav";
import Socials from "./Socials";
import { Squash as Hamburger } from "hamburger-react";
import { cn } from "@/lib/utils";
import type { SocialLink } from "@/types";

interface HeaderProps {
  socials?: SocialLink[];
}

const Header: React.FC<HeaderProps> = ({ socials = [] }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeNav = () => setIsOpen(false);

  const linkStyles =
    "relative text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 " +
    "after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-violet-600 " +
    "after:transition-all after:duration-300 hover:after:w-full";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-white/90 backdrop-blur-xl shadow-[0_1px_0_rgba(15,23,42,0.05)]"
            : "bg-transparent"
        )}
      >
        <div className="container mx-auto">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Logo />

            {/* Desktop navigation */}
            <Nav
              containerStyles="hidden lg:block"
              listStyles="flex items-center gap-8"
              linkStyles={linkStyles}
            />

            {/* Right side */}
            <div className="flex items-center gap-4">
              <Socials
                socials={socials}
                containerStyles="hidden md:flex items-center gap-2"
                iconStyles="text-slate-500 hover:text-violet-600 transition-colors duration-200 text-base"
              />
              <div className="lg:hidden">
                <Hamburger
                  size={24}
                  duration={0.4}
                  distance="sm"
                  toggled={isOpen}
                  toggle={setIsOpen}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile navigation overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-white/95 backdrop-blur-md flex flex-col items-center justify-center gap-12 lg:hidden transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
      >
        <Nav
          containerStyles="flex flex-col items-center"
          listStyles="flex flex-col items-center gap-7"
          linkStyles="text-2xl font-medium text-slate-700 hover:text-violet-600 transition-colors"
          closeNav={closeNav}
        />
        <Socials
          socials={socials}
          containerStyles="flex items-center gap-4"
          iconStyles="text-base w-10 h-10 border border-slate-200 rounded-full text-slate-600 flex items-center justify-center hover:border-violet-500 hover:text-violet-600 transition-colors"
        />
      </div>
    </>
  );
};

export default Header;