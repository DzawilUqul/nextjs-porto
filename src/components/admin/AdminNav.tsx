"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { FiExternalLink, FiLogOut, FiMenu, FiX } from "react-icons/fi";
import { logoutAction } from "@/lib/actions";
import { cn } from "@/lib/utils";

export interface NavGroup {
  name: string;
  items: { key: string; title: string }[];
}

const row =
  "flex min-h-[40px] w-full items-center gap-2.5 rounded-control px-3 text-left font-medium transition-colors hover:bg-white/10";

function Items({ groups, onNavigate }: { groups: NavGroup[]; onNavigate?: () => void }) {
  const pathname = usePathname();
  const link = (href: string, title: string) => {
    const current = pathname === href;
    return (
      <Link
        href={href}
        onClick={onNavigate}
        aria-current={current ? "page" : undefined}
        className={cn(row, current && "bg-violet-600 text-white hover:bg-violet-600")}
      >
        {title}
      </Link>
    );
  };
  return (
    <div className="flex flex-1 flex-col justify-between gap-8">
      <nav aria-label="Admin" className="space-y-6">
        {link("/admin", "Overview")}
        {groups.map((group) => (
          <div key={group.name}>
            <h2 className="mb-1 px-3 text-[15px] text-violet-300">{group.name}</h2>
            <ul>
              {group.items.map((item) => (
                <li key={item.key}>{link(`/admin/${item.key}`, item.title)}</li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="border-t border-violet-800 pt-4">
        <a href="/" target="_blank" className={row}>
          <FiExternalLink aria-hidden="true" />
          Open the site
        </a>
        <form action={logoutAction}>
          <button type="submit" className={row}>
            <FiLogOut aria-hidden="true" />
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AdminNav({ groups }: { groups: NavGroup[] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col overflow-y-auto bg-violet-950 p-4 text-violet-100 lg:flex">
        <p className="mb-6 px-3 pt-2 font-display text-[1.75rem] font-extrabold leading-none text-white">Site admin</p>
        <Items groups={groups} />
      </aside>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <div className="sticky top-0 z-30 flex h-16 items-center justify-between bg-violet-950 px-5 text-white lg:hidden">
          <p className="font-display text-[1.75rem] font-extrabold leading-none">Site admin</p>
          <Dialog.Trigger className="-mr-2 grid h-11 w-11 place-items-center text-2xl" aria-label="Open menu">
            <FiMenu aria-hidden="true" />
          </Dialog.Trigger>
        </div>
        <Dialog.Portal>
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-violet-950 p-5 text-violet-100 lg:hidden"
          >
            <div className="mb-4 flex items-center justify-between text-white">
              <Dialog.Title className="font-display text-[1.75rem] font-extrabold leading-none">Site admin</Dialog.Title>
              <Dialog.Close className="-mr-2 grid h-11 w-11 place-items-center text-2xl" aria-label="Close menu">
                <FiX aria-hidden="true" />
              </Dialog.Close>
            </div>
            <Items groups={groups} onNavigate={() => setOpen(false)} />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
