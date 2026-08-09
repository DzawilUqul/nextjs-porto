import { getEducationBySlug } from "@/lib/content";
import PortfolioItem from "@/components/PortfolioItem";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function EducationDetailPage({ params }: { params: { slug: string } }) {
  const education = await getEducationBySlug(params.slug);
  if (!education) notFound();

  return <PortfolioItem data={education} type="education" />;
}