import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Article from "@/components/article/Article";
import { certificationArticle } from "@/lib/article";
import { getCertifications } from "@/lib/content";
import { summaryOf } from "@/lib/works";

type Props = { params: { slug: string } };

const find = async (slug: string) => (await getCertifications()).find((item) => item.slug === slug);

export async function generateStaticParams() {
  return (await getCertifications()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await find(params.slug);
  return item ? { title: item.title, description: summaryOf(item) } : {};
}

export default async function CertificatePage({ params }: Props) {
  const item = await find(params.slug);
  if (!item) notFound();
  return <Article article={certificationArticle(item)} parent={{ label: "All certificates", href: "/journey#certificates" }} />;
}
