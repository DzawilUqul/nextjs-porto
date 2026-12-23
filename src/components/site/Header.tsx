"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { FiMenu, FiX } from "react-icons/fi";
import { cn } from "@/lib/utils";
import Wordmark from "./Wordmark";

const nav = [
  { name: "Works", href: "/works" },
  { name: "Journey", href: "/journey" },
  { name: "About", href: "/#about" },
];

export default function Header({ name }: { name: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b bg-white">
      <div className="container flex h-16 items-center justify-between gap-6">
        <Wordmark name={name} />

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              className={cn(
                "flex h-16 items-center border-b-2 border-transparent pt-0.5 font-medium transition-colors hover:text-violet-700",
                isCurrent(item.href) && "border-violet-600 text-violet-700"
              )}
            >
              {item.name}
            </Link>
          ))}
          <Link href="/#contact" className="btn btn-primary btn-sm">
            Contact me
          </Link>
        </nav>

        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger className="-mr-2 grid h-11 w-11 place-items-center text-2xl md:hidden" aria-label="Open menu">
            <FiMenu aria-hidden="true" />
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Content
              aria-describedby={undefined}
              className="fixed inset-0 z-50 flex flex-col bg-white data-[state=open]:animate-in data-[state=open]:fade-in-0 md:hidden"
            >
              <div className="container flex h-16 shrink-0 items-center justify-between border-b">
                <Dialog.Title className="font-display text-[1.75rem] font-extrabold leading-none">Menu</Dialog.Title>
                <Dialog.Close className="-mr-2 grid h-11 w-11 place-items-center text-2xl" aria-label="Close menu">
                  <FiX aria-hidden="true" />
                </Dialog.Close>
              </div>
              <nav aria-label="Main" className="container flex flex-col py-4">
                {[{ name: "Home", href: "/" }, ...nav, { name: "Contact", href: "/#contact" }].map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="border-b py-4 font-display text-4xl font-bold leading-none aria-[current=page]:text-violet-700"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
