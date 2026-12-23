import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Article from "@/components/article/Article";
import { experienceArticle } from "@/lib/article";
import { getExperiences } from "@/lib/content";
import { summaryOf } from "@/lib/works";

type Props = { params: { slug: string } };

const find = async (slug: string) => (await getExperiences()).find((item) => item.slug === slug);

export async function generateStaticParams() {
  return (await getExperiences()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await find(params.slug);
  return item ? { title: item.title, description: summaryOf(item) } : {};
}

export default async function ExperiencePage({ params }: Props) {
  const item = await find(params.slug);
  if (!item) notFound();
  return <Article article={experienceArticle(item)} parent={{ label: "All work experience", href: "/journey#work" }} />;
}
