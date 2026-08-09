import { Education, WorkExperience } from "@/types";

// ============================================================
// Education Data
// ============================================================

export const educationData: Education[] = [
  {
    slug: "ugm",
    title: "Student Exchange at Universitas Gadjah Mada (UGM)",
    program: "Student Mobility Program",
    institution: "Universitas Gadjah Mada",
    period: "12 Feb 2024 - 30 Jul 2024",
    description:
      "As part of the Student Mobility program, I had the privilege of joining Universitas Gadjah Mada (UGM), one of Indonesia's most prestigious universities. During my exchange, I immersed myself in a multidisciplinary learning environment and worked on impactful projects that honed my technical skills and addressed real-world challenges.",
    primaryImage: "/assets/journey/education/ugm/ugm2.webp",
    galleryImages: [],
    author: "Dzawil Uqul",
    publishedDate: "30-07-2024",
    detailsHeading: "Project Completed:",
    details: [
      {
        title: "Elderly Fall Detection System",
        description:
          "Developed a system using computer vision and machine learning to detect and alert caregivers of potential falls among the elderly, contributing to better healthcare monitoring.",
        images: [
          "/assets/journey/education/ugm/fallDetection1.png",
          "/assets/journey/education/ugm/fallDetection2.png",
          "/assets/journey/education/ugm/fallDetection3.png",
        ],
      },
      {
        title: "Drug E-Commerce Store",
        description:
          "Designed and implemented a web-based platform for pharmaceutical product purchases, ensuring user-friendly navigation, secure transactions, and reliable order management.",
        images: [
          "/assets/journey/education/ugm/wrpl1.png",
          "/assets/journey/education/ugm/wrpl2.png",
        ],
      },
      {
        title: "Cloud-Based Web Music Platform",
        description:
          "Created a music streaming application hosted on the cloud, enabling users to upload, share, and play music seamlessly. Integrated backend and frontend features for an engaging user experience.",
        images: [
          "/assets/journey/education/ugm/cloud1.png",
          "/assets/journey/education/ugm/cloud2.png",
        ],
      },
    ],
    footerText:
      "This exchange program was a transformative experience that allowed me to expand my knowledge, collaborate with talented peers, and apply my skills to meaningful projects.",
    footerImages: [
      "/assets/journey/education/ugm/ugm1.webp",
      "/assets/journey/education/ugm/ugm3.webp",
    ],
  },
  {
    slug: "utem",
    title: "Student Exchange at Universiti Teknikal Malaysia Melaka (UTeM)",
    program: "Student Mobility Program",
    institution: "Universiti Teknikal Malaysia Melaka",
    period: "6 Oct 2025 - 8 Feb 2026",
    description:
      "As part of the Student Mobility program, I had the privilege of joining Universiti Teknikal Malaysia Melaka (UTeM). During my exchange, I immersed myself in a multidisciplinary learning environment and worked on impactful projects that honed my technical skills and addressed real-world challenges.",
    primaryImage: "/assets/journey/education/ugm/ugm2.webp",
    galleryImages: [],
    author: "Dzawil Uqul",
    publishedDate: "30-07-2024",
    detailsHeading: "Project Completed:",
    details: [
      {
        title: "Elderly Fall Detection System",
        description:
          "Developed a system using computer vision and machine learning to detect and alert caregivers of potential falls among the elderly, contributing to better healthcare monitoring.",
        images: [
          "/assets/journey/education/ugm/fallDetection1.png",
          "/assets/journey/education/ugm/fallDetection2.png",
          "/assets/journey/education/ugm/fallDetection3.png",
        ],
      },
      {
        title: "Drug E-Commerce Store",
        description:
          "Designed and implemented a web-based platform for pharmaceutical product purchases, ensuring user-friendly navigation, secure transactions, and reliable order management.",
        images: [
          "/assets/journey/education/ugm/wrpl1.png",
          "/assets/journey/education/ugm/wrpl2.png",
        ],
      },
      {
        title: "Cloud-Based Web Music Platform",
        description:
          "Created a music streaming application hosted on the cloud, enabling users to upload, share, and play music seamlessly. Integrated backend and frontend features for an engaging user experience.",
        images: [
          "/assets/journey/education/ugm/cloud1.png",
          "/assets/journey/education/ugm/cloud2.png",
        ],
      },
    ],
    footerText:
      "This exchange program was a transformative experience that allowed me to expand my knowledge, collaborate with talented peers, and apply my skills to meaningful projects.",
    footerImages: [
      "/assets/journey/education/ugm/ugm1.webp",
      "/assets/journey/education/ugm/ugm3.webp",
    ],
  },
];

// ============================================================
// Work Experience Data
// ============================================================

export const experienceData: WorkExperience[] = [
  {
    slug: "bimbingan-karir",
    title: "Teaching Assistant in 'Bimbingan Karir Bengkel Koding'",
    program: "Research Assistant - Bengkel Koding (Data Science Workshop)",
    company: "Bengkel Koding",
    period: "18 Nov 2024 - 11 Jan 2025",
    description:
      "As a Research Assistant at Bengkel Koding, I was entrusted with guiding students in the Data Science Workshop, a part of the Career Guidance course. My responsibilities included developing structured learning materials that covered fundamental to advanced Data Science concepts, incorporating case studies, and preparing students for the Lembaga Sertifikasi Profesi (LSP) Data Science certification exam. Beyond material development, I actively assisted students through in-person and online consultations, helping them with assignments, clarifying complex topics, and providing feedback to strengthen their understanding. Through this role, I was able to support students in their learning journey while refining my own expertise in Data Science education and mentorship.",
    primaryImage: "/assets/journey/experience/bk1.jpeg",
    galleryImages: [],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "Data Science", iconName: "FaChartLine" },
    ],
    author: "Dzawil Uqul",
    publishedDate: "18 Nov 2024 - 11 Jan 2025",
    detailsHeading: "Work's Done:",
    details: [
      {
        title: "Developed structured learning materials for the Data Science Workshop",
        description:
          "The materials included case studies and exercises to help students apply theoretical knowledge to real-world scenarios.",
        images: [
          "/assets/journey/experience/kidney1.png",
          "/assets/journey/experience/kidney2.png",
        ],
      },
      {
        title: "Prepared students for the Lembaga Sertifikasi Profesi (LSP) Data Science certification exam.",
        description:
          "I guided students in understanding the exam's requirements and helped them practice with mock exams.",
        images: [
          "/assets/journey/experience/bk1.jpeg",
          "/assets/journey/experience/bk2.jpeg",
        ],
      },
      {
        title: "Assisted students through in-person and online consultations",
        description:
          "I provided guidance on assignments, clarified complex topics, and gave feedback to help students improve their understanding.",
        images: [
          "/assets/journey/experience/bk3.jpeg",
          "/assets/journey/experience/bk4.jpeg",
        ],
      },
    ],
  },
  {
    slug: "bengkel-koding",
    title: "Research Assistant at Bengkel Koding",
    program: "Internship at Bengkel Koding",
    company: "Bengkel Koding",
    period: "6 Apr 2024 - 21 Jun 2025",
    description:
      "In my role as a Research Assistant at Bengkel Koding, a flagship program of the Informatics Engineering S1 program at Universitas Dian Nuswantoro, I contributed to developing a facial recognition-based attendance model combined with duration tracking using computer vision technology on the Jetson Nano. The system was designed not only to identify employee attendance at check-in but also to track their presence continuously during working hours. Additionally, I played a key role in the creation of a research proposal titled 'Implementing Deep Learning for Real-Time Presence Recognition and Detection in the Workplace' alongside a lecturer. This proposal suggests leveraging deep learning algorithms to improve the accuracy, security, and efficiency of attendance management in the workplace. Bengkel Koding also offers a platform for LMS-based learning, assisting students in preparing for LSP certification exams and developing technical and non-technical skills, including programming and teamwork. I had the opportunity to contribute to the development of learning materials and assist students in understanding complex concepts in data science and machine learning. I also supported students in their learning journey by providing guidance on assignments, clarifying complex topics, and giving feedback to help them improve their understanding. Through this program, I was able to contribute to both technological advancements and research in the field of computer vision and deep learning.",
    primaryImage: "/assets/journey/experience/bengkod1.jpeg",
    galleryImages: [
      "/assets/journey/experience/bengkod1.jpeg",
      "/assets/journey/experience/bengkod2.jpeg",
      "/assets/journey/experience/bengkod3.jpeg",
    ],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "Computer Vision", iconName: "FaCamera" },
      { name: "Deep Learning", iconName: "FaBrain" },
    ],
    author: "Dzawil Uqul",
    publishedDate: "6 Apr 2024 - 21 Jun 2025",
    footerImages: [
      "/assets/journey/experience/bengkod1.jpeg",
      "/assets/journey/experience/bengkod2.jpeg",
      "/assets/journey/experience/bengkod3.jpeg",
    ],
  },
  {
    slug: "sedes",
    title: "Teaching Assistant at Sedes Sapientiae High School (SMA SEDES)",
    program: "Sedes Sapientiae High School",
    company: "Sedes Sapientiae High School",
    period: "10 Dec 2024 - 11 Dec 2024",
    description:
      "I had the opportunity to be a Teaching Assistant at Sedes Sapientiae High School, where I assisted my lecturer in teaching high school students about AI and data science. As part of the learning process, we worked on a project focused on diabetes prediction, applying machine learning techniques to analyze health data. To further share our insights and inspire more students, I presented our project at Bengkel Koding in Udinus. This experience allowed me to contribute to AI education at an early stage while refining my ability to explain complex concepts in a simple and engaging way.",
    primaryImage: "/assets/journey/experience/sedes1.webp",
    galleryImages: [
      "/assets/journey/experience/sedes1.webp",
      "/assets/journey/experience/sedes2.webp",
      "/assets/journey/experience/sedes3.jpeg",
    ],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "AI", iconName: "FaBrain" },
    ],
    author: "Dzawil Uqul",
    publishedDate: "10 Dec 2024 - 11 Dec 2024",
    footerImages: [
      "/assets/journey/experience/sedes1.webp",
      "/assets/journey/experience/sedes2.webp",
      "/assets/journey/experience/sedes3.jpeg",
    ],
  },
  {
    slug: "btng-2024",
    title: "Teaching Assistant BTNG 2024 - Game Division",
    program: "Dian Nuswantoro Computer Club (DNCC)",
    company: "DNCC",
    period: "2024",
    description:
      "As a Teaching Assistant in the Game Division for BTNG 2024 at DNCC, I taught Object-Oriented Programming (OOP) in C# and Unity Essentials to new students at Udinus. My role involved introducing core programming concepts, helping students understand how to structure their code using OOP principles, and guiding them through Unity's fundamental workflows. I also assisted students in troubleshooting their projects and applying best practices in game development. This experience allowed me to refine my teaching skills while supporting aspiring game developers in their learning journey.",
    primaryImage: "/assets/journey/experience/btng2024-1.webp",
    galleryImages: [],
    technologies: [
      { name: "Unity", iconName: "SiUnity" },
      { name: "C#", iconName: "SiSharp" },
    ],
    author: "Dzawil Uqul",
    publishedDate: "01 February 2025",
  },
  {
    slug: "btng-2023",
    title: "Teaching Assistant BTNG 2023 - Game Division",
    program: "Dian Nuswantoro Computer Club (DNCC)",
    company: "DNCC",
    period: "2023",
    description:
      "As a Teaching Assistant in the Game Division for BTNG 2023 at DNCC, I had the opportunity to guide new students at Udinus in their first steps into game development. I taught them how to create a basic 3D Flappy Bird game, introducing fundamental concepts of Unity, game physics, and basic scripting. My role involved not only explaining technical aspects but also helping students troubleshoot issues and understand the logic behind game mechanics. This experience strengthened my teaching skills and deepened my passion for mentoring aspiring game developers.",
    primaryImage: "/assets/journey/experience/btng2023-1.webp",
    galleryImages: [
      "/assets/journey/experience/btng2023-1.webp",
      "/assets/journey/experience/btng2023-2.webp",
    ],
    technologies: [
      { name: "Unity", iconName: "SiUnity" },
      { name: "C#", iconName: "SiSharp" },
    ],
    author: "Dzawil Uqul",
    publishedDate: "01 February 2025",
    footerImages: [
      "/assets/journey/experience/btng2023-1.webp",
      "/assets/journey/experience/btng2023-2.webp",
    ],
  },
  {
    slug: "gac",
    title: "GAC Mech AI",
    program: "Internship at Game AI Code (GAC)",
    company: "Game AI Code (GAC)",
    period: "2024",
    description:
      "In my contribution to the Game AI Code (GAC) project, I developed key gameplay mechanics, including player and enemy health systems, a battle timer to regulate combat duration, and a movement path mechanism. Additionally, I enhanced the game's visual experience by implementing VFX from the Unity Asset Store. Through this project, I deepened my understanding of game AI, system design, and real-time effects integration in Unity.",
    primaryImage: "/assets/journey/experience/gac1.webp",
    galleryImages: [
      "/assets/journey/experience/gac1.webp",
      "/assets/journey/experience/gac2.webp",
      "/assets/journey/experience/gac3.webp",
    ],
    technologies: [
      { name: "Unity", iconName: "SiUnity" },
      { name: "C#", iconName: "SiSharp" },
      { name: "Game AI", iconName: "FaRobot" },
    ],
    author: "Dzawil Uqul",
    publishedDate: "01 February 2025",
    github: "https://github.com/gac-research-club",
    relatedLink: "https://gaclab.com/",
    footerImages: [
      "/assets/journey/experience/gac1.webp",
      "/assets/journey/experience/gac2.webp",
      "/assets/journey/experience/gac3.webp",
    ],
  },
];

/**
 * Look up an education entry by its slug.
 */
export function getEducationBySlug(slug: string): Education | undefined {
  return educationData.find((e) => e.slug === slug);
}

/**
 * Look up a work experience entry by its slug.
 */
export function getExperienceBySlug(slug: string): WorkExperience | undefined {
  return experienceData.find((e) => e.slug === slug);
}
