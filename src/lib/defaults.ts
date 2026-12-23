import { WorkCategory } from "@/types";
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
import { projectsData, educationData, experienceData, certificationData } from "@/data";

// ============================================================
// Content defaults
// Used as fallback when Supabase is not configured (dev / build),
// and as the seed source for `npm run seed`.
// ============================================================

const getAge = () => {
  const birth = new Date("2000-12-05");
  const now = new Date();
  const hadBirthday =
    now.getMonth() > birth.getMonth() ||
    (now.getMonth() === birth.getMonth() && now.getDate() >= birth.getDate());
  return now.getFullYear() - birth.getFullYear() - (hadBirthday ? 0 : 1);
};

export const defaultSite: SiteContent = {
  name: "Dzawil Uqul",
  tagline: "AI Engineer · Data Scientist · Computer Vision & NLP Researcher",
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
  words: ["AI systems", "computer vision", "data pipelines", "NLP solutions"],
  subtitle:
    "AI Engineer and Data Scientist with a research background in computer vision and natural language processing — turning data and deep learning into products that matter.",
  image: "/assets/hero/lanyard.png",
  imageAlt: "Dzawil Uqul - AI Engineer portrait",
  primaryCta: { label: "Contact me", target: "#contact" },
  secondaryCta: { label: "View my work", target: "/works" },
};

export const defaultStats: HeroStat[] = [
  { value: 3, suffix: "+", label: "Years of experience" },
  { value: 30, suffix: "+", label: "Projects completed" },
  { value: 7, suffix: "+", label: "Certifications earned" },
];

export const defaultAbout: AboutContent = {
  title: "I'm Dzawil Uqul",
  roleLine: "AI Engineer | Computer Vision Researcher | Data Scientist | NLP",
  paragraphs: [
    "I am an Informatics Engineering graduate with a GPA of 3.97, specialized in Artificial Intelligence with a proven talent for architecting and implementing end-to-end computer vision solutions.",
    "My work spans the full development lifecycle — from algorithmic research and deep learning model design to real-world deployment on edge devices like Jetson Nano. I've published research in international seminars and actively build systems both independently and within collaborative university teams.",
    "Beyond research, I build production systems for PT Infashion, an Indonesian knitwear exporter for the US market: a 76-table data platform consolidating seven data sources, a near-real-time Salesforce CDC sync, a 21-page PPIC dashboard with at-most-once email automation, an HR platform for ~300 employees, and factory-floor tracking — all live in production.",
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
    category: WorkCategory.ComputerVision,
    title: "Computer Vision Engineer",
    description:
      "Architecting and implementing end-to-end computer vision solutions — from segmentation and object detection to real-time edge deployment.",
  },
  {
    category: WorkCategory.DataScience,
    title: "Data Scientist",
    description:
      "End-to-end data science: cleaning, EDA, feature engineering, predictive modeling, and statistical analysis to drive actionable insights.",
  },
  {
    category: WorkCategory.NLP,
    title: "NLP Specialist",
    description:
      "Building natural language processing systems — sentiment analysis, semantic search, and AI agents that understand and generate language.",
  },
  {
    category: WorkCategory.AIDev,
    title: "AI Engineer & Automation",
    description:
      "Designing multi-agent AI systems and automation pipelines that research, generate content, and publish fully autonomously.",
  },
];

export const defaultSkills: Skill[] = [
  { name: "Python" },
  { name: "TensorFlow" },
  { name: "Keras" },
  { name: "OpenCV" },
  { name: "ONNX" },
  { name: "CUDA" },
  { name: "Pandas" },
  { name: "NumPy" },
  { name: "scikit-learn" },
  { name: "SQL" },
  { name: "Streamlit" },
  { name: "FastAPI" },
  { name: "TypeScript" },
  { name: "JavaScript" },
  { name: "React" },
  { name: "Next.js" },
  { name: "Node.js" },
  { name: "Git" },
];

export const defaultCertificates: CertificateEntry[] = [
  { name: "NVIDIA", src: "/assets/certificates/nvidia.png" },
  { name: "AWS", src: "/assets/certificates/aws.png" },
  { name: "Dicoding AI", src: "/assets/certificates/BelajarDasarAI.jpg" },
  { name: "Dicoding DS", src: "/assets/certificates/BelajarDasarDS.jpg" },
  { name: "Dicoding SQL", src: "/assets/certificates/BelajarDasarSQL.jpg" },
  { name: "Dicoding Python", src: "/assets/certificates/MemulaiPemrogramanDenganPython.jpg" },
];

export const defaultContact: ContactContent = {
  email: "dzawilu@gmail.com",
  phone: "",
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
  projects: projectsData,
  educations: educationData,
  experiences: experienceData,
  certifications: certificationData,
};