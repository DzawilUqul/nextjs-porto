import React from 'react'
import Link from 'next/link'
import Section from './ui/Section'
import SectionHeading from './ui/SectionHeading'
import Cards from './Cards/Cards'
import type { Education, WorkExperience, Certification } from '@/types'

interface JourneyProps {
  experiences: WorkExperience[];
  educations: Education[];
  certifications: Certification[];
  sliced?: boolean;
}

const Journey: React.FC<JourneyProps> = ({ experiences, educations, certifications, sliced = false }) => {
  return (
    <Section id="journey" className="bg-slate-50/70">
      <SectionHeading
        kicker="04 — My journey"
        title="Professional journey"
        description="The experiences and education that shaped the way I build."
        align="center"
      />
      <Cards
        experiences={experiences}
        educations={educations}
        certifications={certifications}
        slices={sliced ? { experiences: true, educations: true, certifications: true } : undefined}
      />
      {sliced && (
        <div className="flex justify-center mt-10">
          <Link href="/journey" className="btn btn-accent">
            More Journey
          </Link>
        </div>
      )}
    </Section>
  );
};

export default Journey;