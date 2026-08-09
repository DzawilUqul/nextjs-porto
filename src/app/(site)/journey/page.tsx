import Cards from "@/components/Cards/Cards";
import { getExperiences, getEducations, getCertifications } from "@/lib/content";
import SectionHeading from "@/components/ui/SectionHeading";

export const dynamic = "force-dynamic";

export default async function JourneyPage() {
  const [experiences, educations, certifications] = await Promise.all([
    getExperiences(),
    getEducations(),
    getCertifications(),
  ]);

  return (
    <div className="pt-28 pb-24 min-h-screen">
      <div className="container mx-auto max-w-4xl">
        <SectionHeading
          kicker="Journey"
          title="My professional journey"
          description="The experiences, education and skills that got me here."
          align="center"
        />
        <Cards
          experiences={experiences}
          educations={educations}
          certifications={certifications}
        />
      </div>
    </div>
  );
}