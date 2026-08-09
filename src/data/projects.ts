import { Project, WorkCategory } from "@/types";

// ============================================================
// All project / work data — source: personal portfolio markdown
// ============================================================

export const projectsData: Project[] = [
  // ── Computer Vision ──
  {
    slug: "facial-recognition-attendance",
    title: "Facial Recognition Attendance & Duration Tracking System",
    description:
      "A computer vision-based attendance system deployed on a Jetson Nano platform. The facial recognition model automates employee check-in and attendance logging, while a duration tracking feature continuously monitors employee presence throughout working hours. I developed the frontend web application, consuming REST APIs to display live attendance status and work duration data.",
    primaryImage: "/assets/work/thumb-1.png",
    galleryImages: ["/assets/work/thumb-1.png", "/assets/work/thumb-2.png"],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "OpenCV", iconName: "SiOpencv" },
      { name: "ONNX", iconName: "SiOnnx" },
      { name: "CUDA", iconName: "SiNvidia" },
      { name: "React", iconName: "SiReact" },
      { name: "Next.js", iconName: "SiNextdotjs" },
      { name: "FastAPI", iconName: "SiFastapi" },
    ],
    categories: [WorkCategory.ComputerVision],
    link: "https://histori-indoor-duration.natagw.my.id",
    github: "https://github.com/DzawilUqul/person_detection",
    author: "Dzawil Uqul",
    details: [
      {
        title: "Live deployment",
        description:
          "Deployed end-to-end on a Jetson Nano edge device, with a React/Next.js frontend consuming REST APIs for live presence and duration reporting.",
        images: [],
      },
    ],
    footerText:
      "A real production system — from ONNX model inference on edge hardware to a live web dashboard.",
  },
  {
    slug: "elderly-fall-detection",
    title: "Elderly Fall Detection System",
    description:
      "A computer vision system that detects falls in elderly individuals. A Kalman Filter enhances the stability and accuracy of object tracking, while background subtraction isolates moving figures and rapid changes in the tracked bounding box's position and aspect ratio identify a fall event.",
    primaryImage: "/assets/journey/education/ugm/fallDetection1.png",
    galleryImages: [
      "/assets/journey/education/ugm/fallDetection1.png",
      "/assets/journey/education/ugm/fallDetection2.png",
      "/assets/journey/education/ugm/fallDetection3.png",
    ],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "OpenCV", iconName: "SiOpencv" },
    ],
    categories: [WorkCategory.ComputerVision],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Approach",
        description:
          "Background subtraction isolates moving figures; a Kalman Filter smooths tracking noise and rapid bounding-box changes flag fall events — a more stable detection for safety monitoring.",
        images: [],
      },
    ],
  },
  {
    slug: "human-head-detection-hog-svm",
    title: "Human Head Detection using HOG & SVM",
    description:
      "A computer vision model that accurately detects and localizes human heads within digital images. Implements Histogram of Oriented Gradients (HOG) for feature extraction with an SVM classifier, a sliding window for image scanning, and Non-Maximum Suppression (NMS) to eliminate redundant bounding boxes.",
    primaryImage: "/assets/work/thumb-3.png",
    galleryImages: ["/assets/work/thumb-3.png"],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "OpenCV", iconName: "SiOpencv" },
    ],
    categories: [WorkCategory.ComputerVision],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Pipeline",
        description:
          "HOG feature extraction → SVM classification → sliding window scanning → Non-Maximum Suppression for clean, optimized detections.",
        images: [],
      },
    ],
  },

  // ── NLP ──
  {
    slug: "dewakipas-sentiment-analysis",
    title: "Dewakipas Sentiment Analysis via Hybrid Ensemble Model",
    description:
      "An Indonesian NLP system that evaluates public sentiment around a trending chess match video. The pipeline covers data scraping, text cleaning, slang normalization, stopword removal, and Sastrawi stemming; sentiment labels are auto-generated with a lexicon-based approach, followed by data balancing. The final architecture uses a Soft Voting Hybrid Ensemble combining Random Forest, Bidirectional LSTM, and Bidirectional GRU, reaching a maximum accuracy of 92.02%.",
    primaryImage: "/assets/work/thumb-3.png",
    galleryImages: ["/assets/work/thumb-3.png"],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "Sastrawi", iconName: "FaCode" },
      { name: "NLTK", iconName: "FaCode" },
      { name: "scikit-learn", iconName: "SiScikitlearn" },
      { name: "TensorFlow", iconName: "SiTensorflow" },
      { name: "Keras", iconName: "SiKeras" },
      { name: "Pandas", iconName: "SiPandas" },
      { name: "NumPy", iconName: "SiNumpy" },
    ],
    categories: [WorkCategory.NLP],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Architecture",
        description:
          "Soft Voting ensemble across Random Forest, Bi-LSTM, and Bi-GRU delivers a maximum accuracy of 92.02% on Indonesian sentiment data.",
        images: [],
      },
    ],
  },
  {
    slug: "nlp-faq-chatbot",
    title: "NLP-Powered FAQ Chatbot",
    description:
      "A lightweight semantic-search CLI bot built with Python and HuggingFace Sentence Transformers. Uses the paraphrase-multilingual-MiniLM-L12-v2 model to convert text into robust 384-dimensional dense vectors and cosine similarity to map queries to the closest predefined FAQ, gracefully routing unconfident or out-of-scope queries to human support.",
    primaryImage: "/assets/work/thumb-7.png",
    galleryImages: ["/assets/work/thumb-7.png"],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "Hugging Face", iconName: "SiHuggingface" },
    ],
    categories: [WorkCategory.NLP],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Semantic search",
        description:
          "MiniLM multilingual embeddings + cosine similarity route questions to the best FAQ; low-confidence queries are escalated to human support.",
        images: [],
      },
    ],
  },

  // ── Data Science ──
  {
    slug: "co2-emissions-forecasting-china",
    title: "Predictive Modeling of CO2 Emissions in China's Provinces",
    description:
      "Analyzed historical socio-economic data across China's provinces to identify key drivers of carbon dioxide emissions such as GDP and industrial structure. A dual-model approach leverages a Gradient Boosting Regressor for factor impact analysis and an ARIMA time series model to forecast provincial emission trends.",
    primaryImage: "/assets/work/thumb-5.png",
    galleryImages: ["/assets/work/thumb-5.png"],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "scikit-learn", iconName: "SiScikitlearn" },
      { name: "Pandas", iconName: "SiPandas" },
      { name: "Google Colab", iconName: "SiGooglecolab" },
      { name: "Streamlit", iconName: "SiStreamlit" },
    ],
    categories: [WorkCategory.DataScience],
    github: "https://github.com/DzawilUqul/CO2-Emissions-Estimation",
    author: "Dzawil Uqul",
    details: [
      {
        title: "Dual-model approach",
        description:
          "Gradient Boosting regression explains emission drivers, while ARIMA forecasts provincial trends over time.",
        images: [],
      },
    ],
  },
  {
    slug: "ai-data-optimization-business-analytics",
    title: "AI Data Optimization & Business Analytics",
    description:
      "Designed an AI Data Enhancement Pipeline that enriches game data via the Google AI Studio API — processing raw CSV datasets through a Python script to automatically generate game genres, concise descriptions, and player modes. Also extracted actionable product performance and revenue-growth levers from operational datasets using advanced SQL analytics: weekly active streamers, premium churn rates, and high-intent user niches.",
    primaryImage: "/assets/journey/education/ugm/cloud2.png",
    galleryImages: ["/assets/journey/education/ugm/cloud2.png"],
    technologies: [
      { name: "SQL", iconName: "SiPostgresql" },
      { name: "Python", iconName: "SiPython" },
      { name: "Pandas", iconName: "SiPandas" },
      { name: "Google AI Studio", iconName: "SiGoogle" },
    ],
    categories: [WorkCategory.DataScience],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Pipeline",
        description:
          "Raw CSVs → Google AI Studio enrichment → auto-generated genres, descriptions, and player modes; SQL analytics surface growth levers.",
        images: [],
      },
    ],
  },
  {
    slug: "heart-failure-mortality-prediction",
    title: "Heart Failure Mortality Prediction",
    description:
      "A machine learning classification model for early detection and prediction of heart failure mortality using a dataset of 12 clinical features. Executed the full pipeline — data gathering, exploratory data analysis, cleaning, and feature engineering — applied SMOTE to balance the target class, and optimized classification models for reliable predictive performance.",
    primaryImage: "/assets/journey/experience/kidney1.png",
    galleryImages: [
      "/assets/journey/experience/kidney1.png",
      "/assets/journey/experience/kidney2.png",
    ],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "Pandas", iconName: "SiPandas" },
    ],
    categories: [WorkCategory.DataScience],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Pipeline",
        description:
          "EDA → cleaning → feature engineering → SMOTE balancing → tuned classifiers for reliable mortality prediction.",
        images: [],
      },
    ],
  },
  {
    slug: "market-basket-analysis",
    title: "Product Layout Analysis Using Market Basket Analysis",
    description:
      "Analyzed customer purchasing patterns at a retail store to determine an effective product layout using Market Basket Analysis with the Apriori algorithm over 4,768 sales transactions. Generated association rules that formed a new product placement strategy, and deployed a GUI application (Tkinter) to visualize the results and the recommended layout.",
    primaryImage: "/assets/work/thumb-6.png",
    galleryImages: ["/assets/work/thumb-6.png"],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "Pandas", iconName: "SiPandas" },
      { name: "Google Colab", iconName: "SiGooglecolab" },
    ],
    categories: [WorkCategory.DataScience],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Apriori at work",
        description:
          "Association rules mined from 4,768 transactions drive a new product placement strategy, visualized in a Tkinter GUI.",
        images: [],
      },
    ],
  },

  // ── AI & Automation ──
  {
    slug: "n8n-instagram-post-automation",
    title: "n8n Instagram Post Automation",
    description:
      "An end-to-end AI social media manager orchestrating agents, REST APIs, and automated scheduling to independently research news, generate graphics, and publish 100% autonomously. A multi-agent architecture combines a Research Agent for factual data extraction via Gemini, a Content Writer Agent for captions and prompts, and a QA Editor Agent that evaluates options and eliminates AI hallucinations.",
    primaryImage: "/assets/work/thumb-4.png",
    galleryImages: ["/assets/work/thumb-4.png"],
    technologies: [
      { name: "n8n", iconName: "SiN8N" },
      { name: "Google Gemini", iconName: "SiGoogle" },
      { name: "JavaScript", iconName: "SiJavascript" },
    ],
    categories: [WorkCategory.AIDev],
    github: "https://github.com/DzawilUqul/n8n-ig-post-generator",
    author: "Dzawil Uqul",
    details: [
      {
        title: "Multi-agent architecture",
        description:
          "Research → content writing → QA editing agents; native HTTP REST nodes trigger Cloudflare Flux for graphics, and webhooks send instant Gmail alerts.",
        images: [],
      },
    ],
  },
];

/**
 * Look up a project by its slug.
 * Used by detail pages: `/Contents/Work/[slug]`
 */
export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find((p) => p.slug === slug);
}
