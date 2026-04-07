export const PERSONAL_INFO = {
  name: "Bảo",
  role: "Final-year IT student at SaiGon University",
  specialization: "Software Technology",
  about: "Final-year IT student at SaiGon University.",
  education: "2022-Now, SaiGon University",
  gpa: "3.43/4.0",
  email: "giabaokobe1904@gmail.com",
  github: "https://github.com/BaoTran019",
};

export const SKILLS = {
  techStack: [
    "JavaScript",
    "TypeScript",
    "Node.js",
    "Express.js",
    "React",
    "Python",
    "MongoDB",
    "Docker",
    "Kubernetes",
  ],
};

export const PROJECTS = [
  {
    title: "Meap Ticketing",
    github: "https://github.com/BaoTran019/meaptix-microservices",
    tech: ["Node.js", "Docker", "K8s", "NATS", "TypeScript", "JavaScript", "Express.js"],
    description: "A microservices-based e-commerce platform for ticket sales, focusing on architecting a system that can handle concurrent transactions and ensure data consistency. The project implements asynchronous event processing to manage ticket locking and secure payment workflows across distributed services.",
  },
  {
    title: "FoodFast Ordering System",
    github: "https://github.com/BaoTran019/foodfast-ordering-website-system",
    tech: ["JavaScript", "React", "Java", "Spring Boot", "Docker", ],
    description: "A responsive food ordering website developed as an academic project using React and Spring Boot. Supports browsing menus, managing carts, placing orders, and basic delivery tracking, with a focus on clean UI and user-friendly interactions.",
  },
];

export const RESEARCH = [
  {
    title: "Bayesian Network-Based Inference For Pneumonia Diagnosis",
    pdfUrl: "/report_SV2024-90.pdf",
    poster: "/poster.png",
    certificate: "/Cert.jpg",
    description: "🚀 Machine Learning Utilities for Medical Diagnosis 🏥 A research-oriented repository for developing and evaluating ML models in healthcare, focusing on pneumonia and infection diagnosis. Includes models (XGBoost, SVM, Random Forest, Bayesian Network), data loaders, and ROC curve visualization tools. This research is based on Prabaey research.",
  },
];

export const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Software Projects", href: "#projects" },
  { name: "Scientific Research", href: "#research" },
  { name: "Contact", href: "#contact" },
];
