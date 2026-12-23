import type { Metadata } from "next";
import Link from "next/link";
import Credentials from "@/components/journey/Credentials";
import Timeline from "@/components/journey/Timeline";
import { KnitCover } from "@/components/knit/Knit";
import Img, { isImageSrc } from "@/components/ui/Img";
import { articleHref } from "@/lib/article";
import { getCertificates, getCertifications, getEducations, getExperiences } from "@/lib/content";
import { byNewest } from "@/lib/period";
import { summaryOf } from "@/lib/works";

export const metadata: Metadata = {
  title: "Journey",
  description: "Work experience, education and certificates, with dates.",
};

interface Entry {
  href: string;
  title: string;
  place: string;
  period: string;
  text: string;
  image: string;
}

function Entries({ items }: { items: Entry[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li
          key={item.href}
          className="group relative grid gap-x-8 gap-y-4 border-t py-7 sm:grid-cols-[13rem_minmax(0,1fr)] lg:gap-x-12"
        >
          <div className="relative aspect-[4/3] max-h-52 w-full overflow-hidden rounded-swatch bg-wash">
            {isImageSrc(item.image) ? (
              <Img src={item.image} alt="" fill sizes="(max-width: 640px) 100vw, 208px" className="object-cover" />
            ) : (
              <KnitCover motif="zigzag" seed={item.href.split("/").pop() ?? ""} />
            )}
          </div>
          <div>
            <h3 className="text-2xl font-bold leading-snug">
              <Link href={item.href} className="after:absolute after:inset-0 group-hover:text-violet-700">
                {item.title}
              </Link>
            </h3>
            <p className="mt-1 font-semibold">{item.place}</p>
            <p className="text-soft">{item.period}</p>
            <p className="mt-3 max-w-prose text-soft">{item.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

const jumps = [
  { label: "Work experience", href: "#work" },
  { label: "Education", href: "#education" },
  { label: "Certificates", href: "#certificates" },
];

export default async function JourneyPage() {
  const [experiences, educations, certifications, scans] = await Promise.all([
    getExperiences(),
    getEducations(),
    getCertifications(),
    getCertificates(),
  ]);

  return (
    <div className="container py-12 lg:py-16">
      <h1 className="title lg:text-[4.75rem]">Journey</h1>
      <nav aria-label="On this page" className="mb-12 mt-4">
        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          {jumps.map((j) => (
            <li key={j.href}>
              <a href={j.href} className="link inline-flex min-h-[40px] items-center">
                {j.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <h2 className="sr-only">Timeline</h2>
      <Timeline experiences={experiences} educations={educations} />

      <section id="work" aria-labelledby="work-title" className="mt-20">
        <h2 id="work-title" className="title mb-8">
          Work experience
        </h2>
        <Entries
          items={byNewest(experiences, (e) => e.period).map((e) => ({
            href: articleHref.experiences(e.slug),
            title: e.title,
            place: e.company,
            period: e.period,
            text: summaryOf(e, 260),
            image: e.primaryImage,
          }))}
        />
      </section>

      <section id="education" aria-labelledby="education-title" className="mt-20">
        <h2 id="education-title" className="title mb-8">
          Education
        </h2>
        <Entries
          items={byNewest(educations, (e) => e.period).map((e) => ({
            href: articleHref.educations(e.slug),
            title: e.title,
            place: e.institution,
            period: e.period,
            text: summaryOf(e, 260),
            image: e.primaryImage,
          }))}
        />
      </section>

      <section id="certificates" aria-labelledby="certificates-title" className="mt-20">
        <h2 id="certificates-title" className="title mb-8">
          Certificates
        </h2>
        <Credentials certifications={certifications} scans={scans} />
      </section>
    </div>
  );
}
