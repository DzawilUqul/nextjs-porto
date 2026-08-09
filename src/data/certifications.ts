import { Certification } from "@/types";

// ============================================================
// Certifications / Skills Data
// ============================================================

export const certificationData: Certification[] = [
  {
    slug: "nvidia-deep-learning",
    title: "Getting Started with Deep Learning",
    issuer: "NVIDIA Deep Learning Institute",
    date: "2025",
    description:
      "In this course, I learned the basics of deep learning and how to use the NVIDIA Deep Learning Institute (DLI) platform. I gained hands-on experience with deep learning frameworks, including TensorFlow, PyTorch, and Keras, and learned how to build deep learning models for image classification, object detection, and natural language processing.",
    primaryImage: "/assets/certificates/nvidia.png",
    galleryImages: [],
    categories: ["Deep Learning", "AI"],
    author: "Dzawil Uqul",
    publishedDate: "01 February 2025",
  },
  {
    slug: "aws-cloud-foundation",
    title: "AWS Cloud Academy Cloud Foundation",
    issuer: "AWS Cloud Academy",
    date: "2025",
    description:
      "In this course, I learned the basics of cloud computing and how to use the AWS Cloud Academy platform. I gained hands-on experience with AWS services, including EC2, S3, and RDS, and learned how to deploy and manage cloud infrastructure using the AWS Management Console.",
    primaryImage: "/assets/certificates/aws.png",
    galleryImages: [],
    categories: ["Cloud Computing", "AWS"],
    author: "Dzawil Uqul",
    publishedDate: "01 February 2025",
  },
];

/**
 * Look up a certification by its slug.
 */
export function getCertificationBySlug(slug: string): Certification | undefined {
  return certificationData.find((c) => c.slug === slug);
}
