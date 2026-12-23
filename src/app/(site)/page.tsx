import Link from "next/link";
import Credentials from "@/components/journey/Credentials";
import Timeline from "@/components/journey/Timeline";
import About from "@/components/site/About";
import Contact from "@/components/site/Contact";
import Hero from "@/components/site/Hero";
import SelectedWork from "@/components/site/SelectedWork";
import Services from "@/components/site/Services";
import {
  getAbout,
  getCertifications,
  getContact,
  getEducations,
  getExperiences,
  getHero,
  getProjects,
  getServices,
  getSkills,
  getStats,
} from "@/lib/content";

export default async function Home() {
  const [hero, stats, projects, services, skills, about, experiences, educations, certifications, contact] =
    await Promise.all([
      getHero(),
      getStats(),
      getProjects(),
      getServices(),
      getSkills(),
      getAbout(),
      getExperiences(),
      getEducations(),
      getCertifications(),
      getContact(),
    ]);

  return (
    <>
      <Hero hero={hero} stats={stats} />
      <SelectedWork projects={projects} />
      <Services services={services} skills={skills} projects={projects} />
      <About about={about} />

      <section aria-labelledby="journey-title" className="border-t py-16 lg:py-24">
        <div className="container">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <h2 id="journey-title" className="title">
              Work and education
            </h2>
            <Link href="/journey" className="link">
              See the full journey
            </Link>
          </div>
          <Timeline experiences={experiences} educations={educations} />
        </div>
      </section>

      {certifications.length > 0 && (
        <section aria-labelledby="certificates-title" className="border-t py-16 lg:py-24">
          <div className="container">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
              <h2 id="certificates-title" className="title">
                Certificates
              </h2>
              <Link href="/journey#certificates" className="link">
                See the certificate scans
              </Link>
            </div>
            <Credentials certifications={certifications} />
          </div>
        </section>
      )}

      <Contact contact={contact} />
    </>
  );
}
