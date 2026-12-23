import { Education, WorkExperience } from "@/types";

// ============================================================
// Education Data
// ============================================================

export const educationData: Education[] = [
  {
    slug: "udinus",
    title: "Bachelor of Science in Informatics",
    program: "Informatics Engineering",
    institution: "Universitas Dian Nuswantoro",
    period: "September 2022 - March 2026",
    description:
      "Graduated with an outstanding GPA of 3.97. Specialized in Artificial Intelligence with a proven talent for architecting and implementing end-to-end computer vision solutions — experienced in the full development lifecycle from algorithmic research to deployment, working both independently and within collaborative university teams.",
    primaryImage: "/assets/journey/experience/gac1.webp",
    galleryImages: [],
    author: "Dzawil Uqul",
    publishedDate: "March 2026",
    detailsHeading: "Projects and publications",
    details: [
      {
        title: "Final Year Project: Remote Sensing Land Cover Segmentation",
        description:
          "Deep learning-based semantic segmentation model classifying land cover types from high-resolution remote sensing imagery. Hybrid Swin-UNet + Atrous Spatial Pyramid Pooling (ASPP) architecture for multi-scale feature extraction, evaluated with IoU and Dice coefficient, trained with Lovász-Softmax loss.",
        images: [],
      },
      {
        title: "Advancing Automated Nematode Classification: A ConvNeXtV2 Based Approach",
        description:
          "Published as first author at the International Seminar on Application for Technology of Information and Communication (iSemantic) — earning the Best Paper Award.",
        images: [],
      },
      {
        title: "A Hybrid CBAM Vision Transformer for Retinal Disease Classification (OCT)",
        description:
          "Co-authored and published at the International Seminar on Application for Technology of Information and Communication.",
        images: [],
      },
      {
        title: "Integrating LITE into BoT-SORT for Multi-Object Tracking on MOT20",
        description:
          "Co-authored and published in KINETIK: Game Technology, Information System, Computer Network, Computing, Electronics, and Control.",
        images: [],
      },
      {
        title: "Predicting Short-Term Hotel Bookings with an Ablation-Refined XGBoost Model",
        description:
          "Co-authored and published at the International Seminar on Application for Technology of Information and Communication.",
        images: [],
      },
    ],
    footerText:
      "GPA 3.97 · AI specialization · 5 publications including a Best Paper Award.",
  },
  {
    slug: "utem",
    title: "Student Mobility Program at Universiti Teknikal Malaysia Melaka",
    program: "Computer Science",
    institution: "Universiti Teknikal Malaysia Melaka (UTeM)",
    period: "October 2025 - February 2026",
    description:
      "Participated in an international mobility program focusing on advanced computer science studies and remote sensing research, expanding my research experience in an international academic environment.",
    primaryImage: "/assets/journey/education/utem/iloveutem.webp",
    galleryImages: [
      "/assets/journey/education/utem/afterppt.webp",
      "/assets/journey/education/utem/iloveutem.webp",
      "/assets/journey/education/utem/lastday.webp",
      "/assets/journey/education/utem/presentation.webp",
    ],
    author: "Dzawil Uqul",
    publishedDate: "February 2026",
    footerText:
      "An international mobility program focused on advanced computer science and remote sensing research.",
    footerImages: [
      "/assets/journey/education/utem/presentation.webp",
      "/assets/journey/education/utem/lastday.webp",
    ],
  },
  {
    slug: "ugm",
    title: "Student Mobility Program at Universitas Gadjah Mada",
    program: "Computer Science",
    institution: "Universitas Gadjah Mada",
    period: "February 2024 - June 2024",
    description:
      "Completed an inbound student mobility program at Universitas Gadjah Mada, achieving a GPA of 3.64.",
    primaryImage: "/assets/journey/education/ugm/ugm2.webp",
    galleryImages: [
      "/assets/journey/education/ugm/ugm1.webp",
      "/assets/journey/education/ugm/ugm3.webp",
    ],
    author: "Dzawil Uqul",
    publishedDate: "June 2024",
    footerText:
      "An inbound mobility program completing advanced computer science coursework with a GPA of 3.64.",
  },
];

// ============================================================
// Work Experience Data
// ============================================================

export const experienceData: WorkExperience[] = [
  {
    slug: "it-automation-engineer-infashion",
    title: "IT & Automation Engineer",
    program: "",
    company: "PT Infashion",
    period: "September 2026 - Present",
    description:
      "I build the systems that connect sales, factory and business data at an Indonesian knitwear exporter for the US: Salesforce and Shopify integrations, real-time data sync, automation, and AI-assisted tools used daily by PPIC, sales reps and management.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "FastAPI", iconName: "SiFastapi" },
      { name: "React", iconName: "SiReact" },
      { name: "PostgreSQL", iconName: "SiPostgresql" },
      { name: "Salesforce", iconName: "SiSalesforce" },
      { name: "Shopify", iconName: "SiShopify" },
      { name: "Docker", iconName: "SiDocker" },
    ],
    author: "Dzawil Uqul",
    publishedDate: "September 2026 - Present",
    detailsHeading: "What I do",
    details: [
      {
        title: "Data and integrations",
        description:
          "A 76-table data platform that brings orders, traffic and ad spend into one database, and a sync that copies about 74,000 wholesale orders from Salesforce within seconds of a change.",
        images: [],
      },
      {
        title: "Automation that people approve",
        description:
          "Payment reminders that never send the same email twice. AI reads the dates customers ask for, and a person makes every decision.",
        images: [],
      },
      {
        title: "Internal tools",
        description:
          "A 21-page dashboard for production planning, a web order form with a live product catalog, and an HR platform for about 300 employees. [See the projects](/works?q=Infashion)",
        images: [],
      },
    ],
    footerText: "AI proposes, humans approve.",
  },
  {
    slug: "front-end-developer-udinus",
    title: "Front End Developer",
    program: "Internship",
    company: "Universitas Dian Nuswantoro",
    period: "April 2024 - June 2025",
    description:
      "Contributed to the development of the web interface for the Facial Recognition Attendance & Duration Tracking System project, ensuring a seamless user experience for displaying live employee attendance status and work duration data.",
    primaryImage: "/assets/journey/experience/IMG_5955_result.jpg",
    galleryImages: [],
    technologies: [
      { name: "React", iconName: "SiReact" },
      { name: "Next.js", iconName: "SiNextdotjs" },
    ],
    author: "Dzawil Uqul",
    publishedDate: "April 2024 - June 2025",
    detailsHeading: "What I did",
    details: [
      {
        title: "Live attendance dashboard",
        description:
          "Built the web frontend consuming REST APIs to display live employee attendance status and work duration data.",
        images: [],
      },
    ],
  },
  {
    slug: "research-assistant-udinus",
    title: "Research Assistant",
    program: "Academic Internship",
    company: "Universitas Dian Nuswantoro",
    period: "October 2024 - June 2025",
    description:
      "Partnered with lecturers and research team members to execute experiments, optimize model performance, and contribute to research outcomes in multi-object tracking and computer vision. Served as a core assistant in the preparation and structuring of academic Computer Vision research papers.",
    primaryImage: "/assets/journey/education/ugm/fallDetection2.png",
    galleryImages: [],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "Computer Vision", iconName: "FaCamera" },
    ],
    author: "Dzawil Uqul",
    publishedDate: "October 2024 - June 2025",
    detailsHeading: "What I did",
    details: [
      {
        title: "Research experiments",
        description:
          "Executed experiments and optimized model performance in multi-object tracking and computer vision, and co-authored academic research papers.",
        images: [],
      },
    ],
  },
  {
    slug: "data-scientist-udinus",
    title: "Data Scientist",
    program: "Internship",
    company: "Universitas Dian Nuswantoro",
    period: "April 2024 - June 2025",
    description:
      "Contributed to the research, development, and architectural design of object detection and person tracking models deployed for the Facial Recognition Attendance & Duration Tracking System.",
    primaryImage: "/assets/journey/experience/bengkod1.jpeg",
    galleryImages: [
      "/assets/journey/experience/bengkod1.jpeg",
      "/assets/journey/experience/bengkod2.jpeg",
      "/assets/journey/experience/bengkod3.jpeg",
    ],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "OpenCV", iconName: "SiOpencv" },
      { name: "ONNX", iconName: "SiOnnx" },
      { name: "CUDA", iconName: "SiNvidia" },
    ],
    author: "Dzawil Uqul",
    publishedDate: "April 2024 - June 2025",
    detailsHeading: "What I did",
    details: [
      {
        title: "Detection & tracking models",
        description:
          "Researched and architected object detection and person tracking models (DeepSort, MobileNet) deployed on Jetson Nano.",
        images: [],
      },
    ],
    footerImages: [
      "/assets/journey/experience/bengkod2.jpeg",
      "/assets/journey/experience/bengkod3.jpeg",
    ],
  },
  {
    slug: "teaching-assistant-data-science",
    title: "Teaching Assistant - Bengkel Koding Data Science",
    program: "Academic Internship",
    company: "Universitas Dian Nuswantoro",
    period: "November 2024 - June 2025",
    description:
      "Responsible for compiling materials, designing exercises, and administering exams for students taking the Bengkel Koding Data Science course. Developed and taught a comprehensive curriculum, created practical assignments using diverse datasets, and successfully prepared students for the Professional Certification (LSP) exam through targeted instruction and simulations.",
    primaryImage: "/assets/journey/experience/bk1.jpeg",
    galleryImages: [
      "/assets/journey/experience/bk1.jpeg",
      "/assets/journey/experience/bk2.jpeg",
      "/assets/journey/experience/bk3.jpeg",
      "/assets/journey/experience/bk4.jpeg",
    ],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "Data Science", iconName: "FaChartLine" },
    ],
    author: "Dzawil Uqul",
    publishedDate: "November 2024 - June 2025",
    detailsHeading: "What I did",
    details: [
      {
        title: "Curriculum & exam preparation",
        description:
          "Designed exercises and exams, and prepared students for the LSP Data Science certification through targeted instruction and simulations.",
        images: [],
      },
    ],
    footerImages: ["/assets/journey/experience/bk3.jpeg", "/assets/journey/experience/bk4.jpeg"],
  },
  {
    slug: "guest-speaker-sedes",
    title: "Guest Speaker - AI Application Development Workshop",
    program: "AI Application Development Workshop",
    company: "Sedes Sapientiae High School",
    period: "December 2024",
    description:
      "Delivered an engaging presentation on fundamental Artificial Intelligence concepts and their real-world applications to high school students. Facilitated a hands-on workshop, guiding students through the process of developing a basic AI-powered web application.",
    primaryImage: "/assets/journey/experience/sedes1.jpg",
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
    publishedDate: "December 2024",
    footerImages: ["/assets/journey/experience/sedes2.webp", "/assets/journey/experience/sedes3.jpeg"],
  },
];
