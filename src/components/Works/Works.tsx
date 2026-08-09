"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import SectionHeading from "../ui/SectionHeading";
import WorkItem from "./WorkItem";
import { Project, WorkCategory } from "@/types";

interface WorksProps {
  projects: Project[];
  loadMoreButton?: boolean;
  sliced?: boolean;
}

const Works: React.FC<WorksProps> = ({ projects, loadMoreButton = false, sliced = false }) => {
  const uniqueCategories = Array.from(
    new Set(projects.flatMap((item) => item.categories))
  );
  const tabData = ["All", ...uniqueCategories] as WorkCategory[];
  const [tabValue, setTabValue] = useState(tabData[0] ?? WorkCategory.All);

  const filterWork =
    tabValue === WorkCategory.All
      ? projects
      : projects.filter((item) => item.categories.includes(tabValue));

  const visibleWork = sliced ? filterWork.slice(0, 6) : filterWork;

  return (
    <div id="works" className="pt-2 container mx-auto">
      <Tabs value={tabValue} onValueChange={(v) => setTabValue(v as WorkCategory)} className="w-full">
        <div className="flex flex-col lg:flex-row items-center lg:items-end lg:justify-between gap-6">
          <SectionHeading
            kicker="05 — Portfolio"
            title="Featured works"
            description="A selection of projects across computer vision, NLP, data science, and AI automation."
            className="mb-0 lg:mb-0"
          />
          {tabData.length > 1 && (
            <TabsList className="max-w-full w-full sm:w-auto flex justify-start overflow-x-auto">
              {tabData.map((category) => (
                <TabsTrigger
                  key={category}
                  value={category}
                  className="whitespace-nowrap flex-1 sm:flex-none"
                >
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          )}
        </div>

        <TabsContent value={tabValue} className="w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={tabValue}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
                {visibleWork.map((item, index) => (
                  <motion.li
                    key={item.slug}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.06 }}
                  >
                    <WorkItem project={item} />
                  </motion.li>
                ))}
              </ul>
              {visibleWork.length === 0 && (
                <p className="text-center text-slate-500 py-16">No projects in this category yet.</p>
              )}
            </motion.div>
          </AnimatePresence>
        </TabsContent>
      </Tabs>

      {(loadMoreButton || sliced) && projects.length > visibleWork.length && (
        <div className="flex justify-center mt-12">
          <Link href="/works" className="btn btn-accent">
            {sliced ? "More Works" : "View all works"}
          </Link>
        </div>
      )}
    </div>
  );
};

export default Works;