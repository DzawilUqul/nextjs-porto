import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Journey from "@/components/Journey";
import Works from "@/components/Works/Works";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import {
  getHero,
  getStats,
  getSkills,
  getServices,
  getAbout,
  getExperiences,
  getEducations,
  getCertifications,
  getProjects,
  getCertificates,
  getContact,
  getSite,
} from "@/lib/content";

export default async function Home() {
  const [hero, stats, skills, services, about, experiences, educations, certifications, projects, certificates, contact, site] =
    await Promise.all([
      getHero(),
      getStats(),
      getSkills(),
      getServices(),
      getAbout(),
      getExperiences(),
      getEducations(),
      getCertifications(),
      getProjects(),
      getCertificates(),
      getContact(),
      getSite(),
    ]);

  return (
    <>
      <Hero hero={hero} stats={stats} skills={skills} />
      <Services services={services} />
      <About about={about} />
      <Journey
        experiences={experiences}
        educations={educations}
        certifications={certifications}
        sliced
      />
      <Works projects={projects} sliced />
      <Certificates certificates={certificates} />
      <Contact contact={contact} socials={site.socials} />
    </>
  );
}