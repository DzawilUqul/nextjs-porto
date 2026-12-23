import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Wordmark({ name, className }: { name: string; className?: string }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex min-h-[44px] items-center font-display text-[1.75rem] font-extrabold leading-none tracking-[0.005em]", className)}
    >
      {name}
    </Link>
  );
}
