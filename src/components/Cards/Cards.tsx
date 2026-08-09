import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import Card from "./Card";
import type { Education, WorkExperience, Certification } from "@/types";

interface JourneyTabsProps {
  slices?: {
    experiences?: boolean;
    educations?: boolean;
    certifications?: boolean;
  };
  experiences: WorkExperience[];
  educations: Education[];
  certifications: Certification[];
}

const Cards: React.FC<JourneyTabsProps> = ({
  experiences,
  educations,
  certifications,
  slices,
}) => {
  const getList = <T,>(items: T[], sliced?: boolean) => (sliced ? items.slice(0, 2) : items);

  return (
    <Tabs defaultValue="experience" className="w-full">
      <TabsList className="w-full sm:w-auto bg-slate-200/40">
        <TabsTrigger value="experience" className="flex-1 sm:flex-none">Experience</TabsTrigger>
        <TabsTrigger value="education" className="flex-1 sm:flex-none">Education</TabsTrigger>
        <TabsTrigger value="skills" className="flex-1 sm:flex-none">My Skills</TabsTrigger>
      </TabsList>

      <TabsContent value="experience">
        <div className="flex flex-col gap-6 lg:pl-0">
          {getList(experiences, slices?.experiences).map((card, index) => (
            <Card
              key={card.slug}
              data={card}
              type="experience"
              isLast={index === getList(experiences, slices?.experiences).length - 1}
            />
          ))}
        </div>
      </TabsContent>

      <TabsContent value="education">
        <div className="flex flex-col gap-6">
          {getList(educations, slices?.educations).map((card, index) => (
            <Card
              key={card.slug}
              data={card}
              type="education"
              isLast={index === getList(educations, slices?.educations).length - 1}
            />
          ))}
        </div>
      </TabsContent>

      <TabsContent value="skills">
        <div className="flex flex-col gap-6">
          {getList(certifications, slices?.certifications).map((card, index) => (
            <Card
              key={card.slug}
              data={card}
              type="skills"
              isLast={index === getList(certifications, slices?.certifications).length - 1}
            />
          ))}
        </div>
      </TabsContent>
    </Tabs>
  );
};

export default Cards;