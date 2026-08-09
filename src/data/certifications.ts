import { Certification } from "@/types";

// ============================================================
// Certifications / Skills Data
// ============================================================

export const certificationData: Certification[] = [
  {
    slug: "associate-data-scientist-bnsp",
    title: "Associate Data Scientist",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    date: "January 28, 2025",
    credential: "62015 25115 007332 2025 (Reg. TIK 1159 000461 2025)",
    description:
      "Nationally recognized certification validating competency in core data science methodologies — collecting data, studying data, validating data, determining data objects, constructing data, determining data labels, and constructing machine learning models.",
    primaryImage: "/assets/certificates/BelajarDasarDS.jpg",
    galleryImages: [],
    categories: ["Data Science"],
    author: "Dzawil Uqul",
    publishedDate: "January 28, 2025",
  },
  {
    slug: "data-scientist-bnsp",
    title: "Data Scientist",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    date: "October 2025",
    description:
      "Official industrial certification verifying expertise in professional data science applications and analytical problem solving.",
    primaryImage: "/assets/certificates/BelajarDasarAI.jpg",
    galleryImages: [],
    categories: ["Data Science"],
    author: "Dzawil Uqul",
    publishedDate: "October 2025",
  },
  {
    slug: "building-advanced-deep-learning-dicoding",
    title: "Membangun Proyek Deep Learning Tingkat Mahir",
    issuer: "Dicoding Indonesia (ID Camp AI Engineer Track)",
    date: "May 2026",
    description:
      "Advanced training for AI/ML/DL engineers focusing on custom deep learning architectures using TensorFlow — low-level tensor manipulation, custom layers, distributed training, advanced computer vision, NLP, recommendation systems, and probabilistic time series forecasting.",
    primaryImage: "/assets/certificates/BelajarDasarAI.jpg",
    galleryImages: [],
    categories: ["Deep Learning", "AI"],
    author: "Dzawil Uqul",
    publishedDate: "May 2026",
  },
  {
    slug: "fundamental-deep-learning-dicoding",
    title: "Fundamental Deep Learning",
    issuer: "Dicoding Indonesia",
    date: "January 2026 - February 2026",
    description:
      "Comprehensive training for Machine Learning Engineers on developing deep learning projects for text and image processing — fundamental neural networks with TensorFlow and Keras, practical NLP implementations, Reinforcement Learning, Generative AI, and deployment strategies.",
    primaryImage: "/assets/certificates/BelajarDasarDS.jpg",
    galleryImages: [],
    categories: ["Deep Learning", "AI"],
    author: "Dzawil Uqul",
    publishedDate: "February 2026",
  },
  {
    slug: "belajar-dasar-sql-dicoding",
    title: "Belajar Dasar Structured Query Language (SQL)",
    issuer: "Dicoding Indonesia",
    date: "September 2027 - October 2027",
    description:
      "Comprehensive training on relational database concepts and SQL operations — table structure design using Data Definition Language (DDL) and information management using Data Manipulation Language (DML), including complex queries, data filtering, aggregations, and table JOINs.",
    primaryImage: "/assets/certificates/BelajarDasarSQL.jpg",
    galleryImages: [],
    categories: ["Database", "SQL"],
    author: "Dzawil Uqul",
    publishedDate: "October 2027",
  },
  {
    slug: "getting-started-deep-learning-nvidia",
    title: "Getting Started with Deep Learning",
    issuer: "NVIDIA",
    date: "October 2024",
    description:
      "Focused on the basics of artificial intelligence, artificial neural network training, and an introduction to Large Language Models (LLM). Provided practical skills using modern deep learning frameworks to implement solutions in computer vision and NLP, including GPU computational acceleration.",
    primaryImage: "/assets/certificates/nvidia.png",
    galleryImages: [],
    categories: ["Deep Learning", "AI"],
    author: "Dzawil Uqul",
    publishedDate: "October 2024",
  },
  {
    slug: "aws-academy-cloud-foundation",
    title: "AWS Academy Cloud Foundation",
    issuer: "Amazon Web Services (AWS)",
    date: "June 2024",
    description:
      "Introductory program covering fundamental cloud computing concepts using Amazon Web Services — core services, security principles, architecture, and pricing models, preparing for professional certification.",
    primaryImage: "/assets/certificates/aws.png",
    galleryImages: [],
    categories: ["Cloud Computing", "AWS"],
    author: "Dzawil Uqul",
    publishedDate: "June 2024",
  },
];

/**
 * Look up a certification by its slug.
 */
export function getCertificationBySlug(slug: string): Certification | undefined {
  return certificationData.find((c) => c.slug === slug);
}