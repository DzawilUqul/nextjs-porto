import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Article from "@/components/article/Article";
import Cover from "@/components/projects/Cover";
import { projectArticle } from "@/lib/article";
import { getProjects } from "@/lib/content";
import { relatedProjects, summaryOf } from "@/lib/works";

type Props = { params: { slug: string } };

const find = async (slug: string) => (await getProjects()).find((p) => p.slug === slug);

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await find(params.slug);
  return project ? { title: project.title, description: summaryOf(project) } : {};
}

export default async function WorkPage({ params }: Props) {
  const project = await find(params.slug);
  if (!project) notFound();
  const related = relatedProjects(await getProjects(), project);

  return (
    <>
      <Article article={projectArticle(project)} parent={{ label: "All works", href: "/works" }} />
      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t bg-wash py-14 lg:py-20">
          <div className="container">
            <h2 id="related-title" className="heading">
              Related projects
            </h2>
            <ul className="mt-7 grid gap-x-8 gap-y-8 md:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug} className="group relative flex gap-5 md:block">
                  <Cover
                    project={p}
                    sizes="(max-width: 768px) 128px, 380px"
                    className="h-20 w-28 shrink-0 md:aspect-[8/5] md:h-auto md:w-full"
                  />
                  <div className="md:mt-4">
                    <h3 className="text-xl font-bold leading-snug">
                      <Link href={`/works/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-violet-700">
                        {p.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-base leading-relaxed text-soft">{summaryOf(p)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
