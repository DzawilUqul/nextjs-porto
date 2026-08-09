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
  secondaryCta: { label: "View my work", target: "#work" },
};

export const defaultStats: HeroStat[] = [
  { value: 3, suffix: "+", label: "Years of experience" },
  { value: 10, suffix: "+", label: "Projects completed" },
  { value: 7, suffix: "+", label: "Certifications earned" },
];

export const defaultAbout: AboutContent = {
  title: "I'm Dzawil Uqul",
  roleLine: "AI Engineer | Computer Vision Researcher | Data Scientist | NLP",
  paragraphs: [
    "I am an Informatics Engineering graduate with a GPA of 3.97, specialized in Artificial Intelligence with a proven talent for architecting and implementing end-to-end computer vision solutions.",
    "My work spans the full development lifecycle — from algorithmic research and deep learning model design to real-world deployment on edge devices like Jetson Nano. I've published research in international seminars and actively build systems both independently and within collaborative university teams.",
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
    iconName: "FaCamera",
    title: "Computer Vision Engineer",
    description:
      "Architecting and implementing end-to-end computer vision solutions — from segmentation and object detection to real-time edge deployment.",
  },
  {
    iconName: "FaChartLine",
    title: "Data Scientist",
    description:
      "End-to-end data science: cleaning, EDA, feature engineering, predictive modeling, and statistical analysis to drive actionable insights.",
  },
  {
    iconName: "FaComments",
    title: "NLP Specialist",
    description:
      "Building natural language processing systems — sentiment analysis, semantic search, and AI agents that understand and generate language.",
  },
  {
    iconName: "FaRobot",
    title: "AI Engineer & Automation",
    description:
      "Designing multi-agent AI systems and automation pipelines that research, generate content, and publish fully autonomously.",
  },
];

export const defaultSkills: Skill[] = [
  { name: "Python", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "TensorFlow", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg" },
  { name: "Keras", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/keras/keras-original.svg" },
  { name: "OpenCV", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg" },
  { name: "ONNX", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/onnx/onnx-original.svg" },
  { name: "CUDA", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cuda/cuda-original.svg" },
  { name: "Pandas", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg" },
  { name: "NumPy", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg" },
  { name: "scikit-learn", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg" },
  { name: "SQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
  { name: "Streamlit", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/streamlit/streamlit-original.svg" },
  { name: "FastAPI", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg" },
  { name: "TypeScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { name: "JavaScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "Next.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original-wordmark.svg" },
  { name: "Node.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
  { name: "Git", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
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