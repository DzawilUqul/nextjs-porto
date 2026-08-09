import { getCertificationBySlug } from "@/lib/content";
import PortfolioItem from "@/components/PortfolioItem";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function SkillDetailPage({ params }: { params: { slug: string } }) {
  const certification = await getCertificationBySlug(params.slug);
  if (!certification) notFound();

  return <PortfolioItem data={certification} type="certification" />;
}