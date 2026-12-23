import Link from "next/link";
import Lightbox from "@/components/article/Lightbox";
import { articleHref } from "@/lib/article";
import { byNewest } from "@/lib/period";
import { cn } from "@/lib/utils";
import type { Certification, CertificateEntry } from "@/types";

interface CredentialsProps {
  certifications: Certification[];
  /** Leave out for the short list on the home page. */
  scans?: CertificateEntry[];
}

export default function Credentials({ certifications, scans = [] }: CredentialsProps) {
  const items = byNewest(certifications, (c) => c.date);
  return (
    <div
      className={cn(scans.length > 0 && "grid gap-12 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-16")}
    >
      <ul className={cn(scans.length === 0 && "grid gap-x-16 md:grid-cols-2")}>
        {items.map((c) => (
          <li key={c.slug} className="group relative grid gap-x-8 border-t py-4 sm:grid-cols-[1fr_auto]">
            <div>
              <h3 className="text-lg font-bold leading-snug">
                <Link
                  href={articleHref.certifications(c.slug)}
                  className="after:absolute after:inset-0 group-hover:text-violet-700"
                >
                  {c.title}
                </Link>
              </h3>
              <p className="mt-0.5 text-base leading-snug text-soft">{c.issuer}</p>
            </div>
            <p className="text-[15px] text-soft sm:pt-0.5 sm:text-right">{c.date}</p>
          </li>
        ))}
      </ul>
      {scans.length > 0 && (
        <div>
          <h3 className="heading">Certificate scans</h3>
          <Lightbox
            images={scans.map((s) => ({ src: s.src, alt: `${s.name} certificate`, caption: s.name }))}
            className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-2"
            ratio="aspect-[4/3]"
          />
        </div>
      )}
    </div>
  );
}
