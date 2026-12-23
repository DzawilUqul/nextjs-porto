import Link from "next/link";
import { FiExternalLink, FiGithub, FiLink, FiYoutube } from "react-icons/fi";
import IconMapper from "@/components/ui/IconMapper";
import { KnitCover } from "@/components/knit/Knit";
import { anchorId, type ArticleData, type ArticleLink } from "@/lib/article";
import { cn } from "@/lib/utils";
import Lightbox from "./Lightbox";
import RichText from "./RichText";

const linkIcon: Record<ArticleLink["icon"], React.ReactNode> = {
  live: <FiExternalLink aria-hidden="true" />,
  code: <FiGithub aria-hidden="true" />,
  video: <FiYoutube aria-hidden="true" />,
  link: <FiLink aria-hidden="true" />,
};

interface ArticleProps {
  article: ArticleData;
  /** Where "back" goes. Left out in the admin preview. */
  parent?: { label: string; href: string };
}

/** One layout for every post: project, job, education entry or certificate. */
export default function Article({ article, parent }: ArticleProps) {
  const {
    title, summary, images, motif, slug, knitted, facts, tags, tools, links,
    highlights, overview, sections, sectionsHeading, closing, closingImages,
  } = article;

  const contents = [
    { id: "overview", label: "Overview" },
    ...sections.map((s, i) => ({ id: `${anchorId(s.title)}-${i + 1}`, label: s.title })),
  ];

  return (
    <article>
      <header className="container pt-8 lg:pt-12">
        {parent && (
          <nav aria-label="Breadcrumb">
            <Link href={parent.href} className="link inline-flex min-h-[40px] items-center">
              {parent.label}
            </Link>
          </nav>
        )}
        <h1 className="title mt-3 max-w-[22ch] lg:text-[4.75rem]">{title}</h1>
        {summary && <p className="mt-5 max-w-[58ch] text-xl leading-relaxed text-soft">{summary}</p>}
        {links.length > 0 && (
          <ul className="mt-7 flex flex-wrap gap-3">
            {links.map((link, i) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn("btn", i === 0 ? "btn-primary" : "btn-quiet")}
                >
                  {linkIcon[link.icon]}
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      {images.length === 0 && knitted && (
        <div className="mt-10 h-44 overflow-hidden sm:h-56 lg:h-64">
          <KnitCover motif={motif} seed={slug} tiles={7} />
        </div>
      )}

      <div className="container mt-10 grid gap-x-16 gap-y-10 pb-16 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_19rem] lg:pb-24">
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          {images.length > 0 && (
            <Lightbox
              lead
              priority
              images={images.map((src, i) => ({
                src,
                alt: images.length > 1 ? `${title}, picture ${i + 1}` : title,
              }))}
              className="mb-12 grid-cols-3 sm:grid-cols-4"
            />
          )}

          {highlights.length > 0 && (
            <dl className="mb-12 grid grid-cols-2 gap-x-8 gap-y-6 border-b pb-10 sm:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
              {highlights.map((h) => (
                <div key={h.label} className="flex flex-col-reverse justify-end gap-1">
                  <dt className="text-[15px] leading-snug text-soft">{h.label}</dt>
                  <dd className="font-display text-[2.75rem] font-extrabold leading-none">{h.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <section id="overview" aria-labelledby="overview-title">
            <h2 id="overview-title" className="heading">
              Overview
            </h2>
            <div className="mt-4">
              <RichText text={overview} />
            </div>
          </section>

          {sections.length > 0 && (
            <section className="mt-14" aria-labelledby="sections-title">
              <h2 id="sections-title" className="heading">
                {sectionsHeading}
              </h2>
              <div className="mt-6 space-y-10">
                {sections.map((section, i) => (
                  <section key={i} id={contents[i + 1].id} className="border-t pt-6">
                    <h3 className="mb-3 text-xl font-bold leading-snug">{section.title}</h3>
                    <RichText text={section.description} />
                    <Lightbox
                      images={section.images.map((src, n) => ({ src, alt: `${section.title}, picture ${n + 1}` }))}
                      className="mt-5 grid-cols-2 sm:grid-cols-3"
                    />
                  </section>
                ))}
              </div>
            </section>
          )}

          {(closing || closingImages.length > 0) && (
            <div className="mt-14 border-t pt-8">
              {closing && (
                <p className="max-w-[40ch] font-display text-[1.875rem] font-bold leading-[1.15] text-violet-900">
                  {closing}
                </p>
              )}
              <Lightbox
                images={closingImages.map((src, n) => ({ src, alt: `${title}, more pictures ${n + 1}` }))}
                className="mt-6 grid-cols-2 sm:grid-cols-3"
              />
            </div>
          )}
        </div>

        {/* On phones the facts come first: they are what people scan for. */}
        <aside className="order-first lg:order-none lg:col-start-2 lg:row-start-1">
          <div className="space-y-8 lg:sticky lg:top-24">
            {facts.length > 0 && (
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 lg:grid-cols-1">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-[15px] text-soft">{f.label}</dt>
                    <dd className="font-semibold leading-snug [overflow-wrap:anywhere]">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {tags.length > 0 && (
              <div>
                <h2 className="text-[15px] text-soft">Kind of work</h2>
                <ul className="mt-1 space-y-0.5">
                  {tags.map((tag) => (
                    <li key={tag.label}>
                      {tag.href ? (
                        <Link href={tag.href} className="link">
                          {tag.label}
                        </Link>
                      ) : (
                        <span className="font-semibold">{tag.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {tools.length > 0 && (
              <div>
                <h2 className="text-[15px] text-soft">Built with</h2>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 lg:flex-col">
                  {tools.map((tool) => (
                    <li key={tool.name} className="flex items-center gap-2.5 font-medium leading-snug">
                      <IconMapper name={tool.iconName} size={17} className="shrink-0 text-violet-700" />
                      {tool.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {contents.length > 2 && (
              <nav aria-label="On this page" className="hidden border-t pt-6 lg:block">
                <h2 className="text-[15px] text-soft">On this page</h2>
                <ul className="mt-1 space-y-1">
                  {contents.map((c) => (
                    <li key={c.id}>
                      <a href={`#${c.id}`} className="font-medium leading-snug underline-offset-4 hover:underline">
                        {c.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </aside>
      </div>
    </article>
  );
}
