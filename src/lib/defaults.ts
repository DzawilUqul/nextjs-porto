import type {
  AboutContent,
  ContactContent,
  HeroContent,
  HeroStat,
  Service,
  SiteContent,
  Skill,
  CertificateEntry,
} from "@/types";

// ============================================================
// Content defaults
// Used as fallback when Supabase is not configured (dev / build),
// and as the seed source for `npm run seed`.
// ============================================================

const currentYear = new Date().getFullYear();

const getAge = () => {
  const birthDate = new Date("2000-12-05");
  const age = currentYear - birthDate.getFullYear();
  const month = new Date().getMonth() - birthDate.getMonth();
  if (month < 0) return age - 1;
  return age;
};

export const defaultSite: SiteContent = {
  name: "Dzawil Uqul",
  tagline: "Full Stack Developer · Game Developer · AI & Data Science",
  socials: [
    { icon: "RiInstagramFill", path: "https://www.instagram.com/dzawil_u/" },
    { icon: "FaEnvelope", path: "mailto:dzawilu@gmail.com" },
    { icon: "FaGithub", path: "https://github.com/DzawilUqul" },
    { icon: "FaLinkedin", path: "https://www.linkedin.com/in/dzawil-uqul-1766ab13b/" },
  ],
};

export const defaultHero: HeroContent = {
  kicker: "Open for opportunities & collaborations",
  title: "I build and design powerful",
  words: ["AI systems", "websites", "scalable apps", "games"],
  subtitle:
    "Passionate about AI, Web Development, and Data Science. I craft products that combine creativity with cutting-edge technology.",
  image: "/assets/hero/lanyard.png",
  imageAlt: "Dzawil Uqul - Developer portrait",
  primaryCta: { label: "Contact me", target: "#contact" },
  secondaryCta: { label: "View my work", target: "#work" },
};

export const defaultStats: HeroStat[] = [
  { value: 4, suffix: "+", label: "Years of experience" },
  { value: 15, suffix: "+", label: "Projects completed" },
  { value: 12, suffix: "+", label: "Certifications earned" },
];

export const defaultAbout: AboutContent = {
  title: "I'm Dzawil Uqul",
  roleLine: "Fullstack Dev | Game Development | Artificial Intelligence | Data Science",
  paragraphs: [
    "I am an Informatics Engineering student with a passion for technology and innovation. My expertise spans three exciting fields: web development, game development, and artificial intelligence (AI), particularly in computer vision.",
    "With hands-on experience in crafting responsive web applications using modern frameworks, developing engaging games with C# and Unity, and researching deep learning for advanced image processing, I aim to create impactful projects that combine creativity and cutting-edge technology.",
  ],
  image: "/assets/hero/dzawil_lanyard.png",
  facts: [
    { label: "Age", value: String(getAge()) },
    { label: "Live in", value: "Semarang, Indonesia" },
    { label: "Email", value: "dzawilu@gmail.com" },
  ],
};

export const defaultServices: Service[] = [
  {
    iconName: "FaLaptopCode",
    title: "Web Development",
    description:
      "Designing and implementing scalable, responsive web applications with modern frameworks and tools.",
  },
  {
    iconName: "FaChartLine",
    title: "Data Scientist",
    description:
      "Performing data cleaning, visualization, and statistical analysis to derive actionable insights.",
  },
  {
    iconName: "FaGamepad",
    title: "Game Development",
    description:
      "Developing interactive and optimized game mechanics using Unity and C#.",
  },
  {
    iconName: "FaCamera",
    title: "Computer Vision Engineer",
    description:
      "Implementing AI-powered image processing and object detection systems.",
  },
];

export const defaultSkills: Skill[] = [
  { name: "C#", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg" },
  { name: "TypeScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { name: "Bootstrap", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg" },
  { name: "CSS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
  { name: "HTML", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
  { name: "JavaScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "Git", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
  { name: "Unity", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/unity/unity-original.svg" },
  { name: "Node.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
  { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "Next.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original-wordmark.svg" },
  { name: "Python", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
];

export const defaultCertificates: CertificateEntry[] = [
  { name: "Nvidia", src: "/assets/certificates/nvidia.png" },
  { name: "Unity", src: "/assets/certificates/unity.png" },
  { name: "Aws", src: "/assets/certificates/aws.png" },
  { name: "Dicoding", src: "/assets/certificates/Dicoding1.jpg" },
  { name: "Dicoding", src: "/assets/certificates/Dicoding2.jpg" },
  { name: "Dicoding", src: "/assets/certificates/Dicoding3.jpg" },
  { name: "Dicoding", src: "/assets/certificates/Dicoding4.jpg" },
  { name: "Kaggle", src: "/assets/certificates/kaggle1.png" },
  { name: "Kaggle", src: "/assets/certificates/kaggle2.png" },
  { name: "Kaggle", src: "/assets/certificates/kaggle3.png" },
];

export const defaultContact: ContactContent = {
  email: "dzawilu@gmail.com",
  phone: "+62 812-3456-7890",
  location: "Semarang, Indonesia",
  formspreeId: "xovqlnjk",
  ctaTitle: "Let's Work Together",
  ctaDescription:
    "Have a project in mind? I'm always excited to collaborate on impactful ideas — get in touch and let's build something great.",
};

// ============================================================
// Reference mapping: every editable key → its fallback value
// ============================================================

export const contentDefaults: Record<string, unknown> = {
  site: defaultSite,
  hero: defaultHero,
  about: defaultAbout,
  services: defaultServices,
  stats: defaultStats,
  skills: defaultSkills,
  certificates: defaultCertificates,
  contact: defaultContact,
  projects: [],
  educations: [],
  experiences: [],
  certifications: [],
};