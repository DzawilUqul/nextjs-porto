import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Article from "@/components/article/Article";
import { educationArticle } from "@/lib/article";
import { getEducations } from "@/lib/content";
import { summaryOf } from "@/lib/works";

type Props = { params: { slug: string } };

const find = async (slug: string) => (await getEducations()).find((item) => item.slug === slug);

export async function generateStaticParams() {
  return (await getEducations()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await find(params.slug);
  return item ? { title: item.title, description: summaryOf(item) } : {};
}

export default async function EducationPage({ params }: Props) {
  const item = await find(params.slug);
  if (!item) notFound();
  return <Article article={educationArticle(item)} parent={{ label: "All education", href: "/journey#education" }} />;
}
