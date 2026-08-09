import { getProjectBySlug } from "@/lib/content";
import PortfolioItem from "@/components/PortfolioItem";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function WorkDetailPage({ params }: { params: { slug: string } }) {
  const project = await getProjectBySlug(params.slug);
  if (!project) notFound();

  return <PortfolioItem data={project} type="project" />;
}