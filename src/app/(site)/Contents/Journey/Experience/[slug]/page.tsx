import { getExperienceBySlug } from "@/lib/content";
import PortfolioItem from "@/components/PortfolioItem";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function ExperienceDetailPage({ params }: { params: { slug: string } }) {
  const experience = await getExperienceBySlug(params.slug);
  if (!experience) notFound();

  return <PortfolioItem data={experience} type="experience" />;
}