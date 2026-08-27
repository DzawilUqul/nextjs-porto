import Image from "next/image";
import Gallery from "@/components/ui/Gallery";
import TechBadge from "@/components/ui/TechBadge";
import type { Project, Education, WorkExperience, Certification, ContentDetail } from "@/types";
import Link from "next/link";

type PortfolioData = Project | Education | WorkExperience | Certification;

interface PortfolioItemProps {
  data: PortfolioData;
  type: "project" | "education" | "experience" | "certification";
}

/** Type guard helpers */
function isProject(data: PortfolioData): data is Project {
  return "technologies" in data && "categories" in data;
}

function isWorkExperience(data: PortfolioData): data is WorkExperience {
  return "company" in data && "technologies" in data;
}

function isEducation(data: PortfolioData): data is Education {
  return "institution" in data && "program" in data && !("company" in data);
}

function isCertification(data: PortfolioData): data is Certification {
  return "issuer" in data && "credential" in data;
}

/**
 * Full detail view component for any content type.
 *
 * Layout on `lg`:
 * ┌──────────────────┬────────────────────┐
 * │  Gallery         │  Title + Meta +    │
 * │  (primary +      │  Description +     │
 * │   thumbnails)    │  Tech Badges +     │
 * │                  │  Links             │
 * └──────────────────┴────────────────────┘
 *
 * On mobile: stacks vertically.
 * Below: full-width detail sections with images.
 */
export default function PortfolioItem({ data }: PortfolioItemProps) {
  const hasGallery = data.galleryImages && data.galleryImages.length > 0;
  const hasDetails = data.details && data.details.length > 0;
  const detailsHeading =
    "detailsHeading" in data && data.detailsHeading
      ? data.detailsHeading
      : "Details";

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="container mx-auto">
        {/* ── Hero Section: 2-column on lg ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          {/* Left: Gallery */}
          <div>
            {hasGallery ? (
              <Gallery
                primaryImage={data.primaryImage}
                images={data.galleryImages}
                alt={data.title}
              />
            ) : (
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-gray-100">
                <Image
                  src={data.primaryImage}
                  fill
                  className="object-cover"
                  alt={data.title}
                  quality={100}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            )}
          </div>

          {/* Right: Info */}
          <div className="flex flex-col gap-4">
            {/* Title */}
            <h1 className="text-3xl lg:text-4xl font-primary leading-tight">
              {data.title}
            </h1>

            {/* Meta info */}
            <div className="flex flex-wrap gap-3 text-sm">
              {isProject(data) && data.author && (
                <MetaTag label="Author" value={data.author} />
              )}
              {isProject(data) && data.publishedDate && (
                <MetaTag label="Published" value={data.publishedDate} />
              )}
              {isEducation(data) && (
                <>
                  <MetaTag label="Institution" value={data.institution} />
                  <MetaTag label="Period" value={data.period} />
                  <MetaTag label="Program" value={data.program} />
                </>
              )}
              {isWorkExperience(data) && (
                <>
                  <MetaTag label="Company" value={data.company} />
                  <MetaTag label="Period" value={data.period} />
                  <MetaTag label="Program" value={data.program} />
                </>
              )}
              {isCertification(data) && (
                <>
                  <MetaTag label="Issuer" value={data.issuer} />
                  <MetaTag label="Date" value={data.date} />
                  {data.credential && (
                    <MetaTag label="Credential" value={data.credential} />
                  )}
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-base leading-relaxed text-justify" dangerouslySetInnerHTML={{ __html: data.description.replace(/\n/g, '<br />') }} />

            {/* Technologies (Project / WorkExperience) */}
            {(isProject(data) || isWorkExperience(data)) &&
              data.technologies.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-2">
                    Technologies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {data.technologies.map((tech, i) => (
                      <TechBadge key={i} tech={tech} />
                    ))}
                  </div>
                </div>
              )}

            {/* Categories (Project) */}
            {isProject(data) && data.categories.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {data.categories.map((cat, i) => (
                  <span
                    key={i}
                    className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            )}

            {/* Links */}
            <div className="flex flex-wrap gap-3 mt-2">
              {isProject(data) && data.github && (
                <LinkButton href={data.github} label="GitHub" />
              )}
              {isProject(data) && data.youtube && (
                <LinkButton href={data.youtube} label="YouTube" />
              )}
              {isProject(data) && data.relatedLink && (
                <LinkButton href={data.relatedLink} label="Related Link" />
              )}
              {isCertification(data) && data.link && (
                <LinkButton href={data.link} label="View Certificate" />
              )}
            </div>
          </div>
        </div>

        {/* ── Detail Sections (full width) ── */}
        {hasDetails && (
          <div className="mt-12">
            <h2 className="text-2xl font-semibold underline mb-8">
              {detailsHeading}
            </h2>
            <div className="space-y-10">
              {data.details!.map((detail, index) => (
                <DetailSection key={index} detail={detail} />
              ))}
            </div>
          </div>
        )}

        {/* ── Footer Section ── */}
        {data.footerText && (
          <div className="mt-12">
            <p className="text-justify indent-10">{data.footerText}</p>
            {data.footerImages && data.footerImages.length > 0 && (
              <div className="flex items-center justify-center gap-5 flex-col md:flex-row my-5">
                {data.footerImages.map((img, i) => (
                  <Image
                    key={i}
                    src={img}
                    alt=""
                    height={250}
                    width={300}
                    priority
                    className="object-contain rounded-md"
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Sub-components ──

function MetaTag({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="bg-violet-950 text-white text-xs font-bold px-2 py-0.5 rounded-md">
        {label}:
      </span>
      <span className="text-sm">{value}</span>
    </div>
  );
}

function LinkButton({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 bg-violet-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-violet-600 transition-colors"
    >
      {label}
    </Link>
  );
}

function DetailSection({ detail }: { detail: ContentDetail }) {
  return (
    <div>
      <h3 className="text-lg font-semibold mb-2">{detail.title}</h3>
      <p className="text-justify" dangerouslySetInnerHTML={{ __html: detail.description.replace(/\n/g, '<br />') }} />
      {detail.images.length > 0 && (
        <div className="flex flex-col lg:flex-row items-center justify-center gap-5 my-5">
          {detail.images.map((img, i) => (
            <Image
              key={i}
              src={img}
              alt={detail.title}
              height={250}
              width={300}
              priority
              className="object-contain rounded-md"
            />
          ))}
        </div>
      )}
    </div>
  );
}
