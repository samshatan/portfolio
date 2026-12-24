import { publicUrl } from '../lib/publicUrl';

type Project = {
  title: string;
  guild: string;
  details: string;
  highlights: string[];
  tech: string[];
  image?: string;
  url?: string;
  githubUrl?: string;
  demoUrl?: string;
};

export const projects: Project[] = [
  {
    title: "SkinFuseNet",
    guild: "Multimodal Skin Lesion Classification",
    details: "A 7-class skin-lesion classifier for HAM10000 that fuses image features from EfficientNetV2 and Swin Transformer V2 with clinical metadata encoded by BERT, trained with Sharpness-Aware Minimization (SAM).",
    highlights: [
      "The resume-reported class-balanced sampler reached 84.66% validation accuracy and 75.2% validation macro-F1",
      "Added Grad-CAM explanations and served image-upload predictions through a FastAPI backend and React.js frontend",
    ],
    tech: ["Python", "PyTorch", "FastAPI", "React.js"],
    image: publicUrl("projects/skinfusenet-benchmarks.png"),
    githubUrl: "https://github.com/Sanasaifi786/SkinFuseNet",
  },
  {
    title: "AI-Powered Pharmacogenomic Clinical Decision System",
    guild: "Clinical Decision Support",
    details: "Converts genomic VCF files into drug-gene risk insights and dosage recommendations based on CPIC guidelines.",
    highlights: [
      "Designed a VCF parser, deterministic rule-based risk engine, and LLM explanation pipeline with Gemini-to-Llama 3 fallback",
      "Implemented phenotype-based dosing for six drug-gene pairs; the LLM provides explanations and does not make clinical decisions",
      "Built a React dashboard with real-time analysis, a genome chatbot, and one-click PDF/JSON report export",
    ],
    tech: ["Python", "FastAPI", "React.js", "Gemini", "Llama 3"],
    image: publicUrl("projects/pharmacogenomic-dashboard.png"),
    githubUrl: "https://github.com/samshatan/AI-Powered-Pharmacogenomic-Clinical-Decision-Support-System",
    demoUrl: "https://genrx.vercel.app/",
  },
  {
    title: "Find-Movie",
    guild: "HTML and CSS",
    details: "A movie discovery interface for searching and browsing films through a focused, easy-to-use layout.",
    highlights: [
      "Search-first browsing so finding a film stays quick",
      "Clean page structure in React, JavaScript, HTML, and CSS",
      "Interface shaped around one clear task instead of extra chrome",
      "Contributed to a team project with clear roles and shared goals",
    ],
    tech: ["HTML", "CSS"],
    image: publicUrl("projects/findmovie.jpg"),
    url: "https://github.com/Sanasaifi786/projectnow",
  },
  {
    title: "E-commerce Platform",
    guild: "Web Application",
    details: "A full-stack shopping experience with authentication, product browsing, and payment-oriented application flows.",
    highlights: [
      "Connected a React front end to Spring Boot and PostgreSQL back end",
      "Authentication and catalog flows that stay readable end to end",
      "Practiced turning a store idea into a working application",
    ],
    tech: ["React", "TypeScript", "Spring Boot", "PostgreSQL", "Tailwind CSS"],
    image: publicUrl("projects/ecommerce.jpg"),
    url: "https://github.com/samshatan/e-commerce-training",
  },
  {
    title: "Todo List",
    guild: "React and TypeScript",
    details: "A straightforward task manager for capturing daily work, organizing priorities, and keeping progress visible.",
    highlights: [
      "Simple capture and organize flow for everyday tasks",
      "Reusable components with a consistent visual system",
      "Practice shipping a complete utility instead of a fragment",
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "Shadcn UI"],
    image: publicUrl("projects/todo.jpg"),
    url: "https://github.com/samshatan/Todo-App",
  },
  {
    title: "Nursery E-Commerce Platform",
    guild: "Full-Stack Multi-Vendor Marketplace",
    details: "A deployed plant marketplace with Admin, Seller, and User roles, JWT authentication, Google OAuth 2.0, and role-based access control for REST APIs.",
    highlights: [
      "Integrated Razorpay payments with server-side signature verification, cart, order tracking, and paginated product/order queries",
      "Added an AI chatbot for plant-care recommendations and customer support",
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS", "JWT", "Google OAuth 2.0"],
    image: publicUrl("projects/plantselling.jpg"),
    url: "https://onlinenursery.in"
  },
  {
    title: "Basic Gaming Site",
    guild: "Phaser 3",
    details: "A simple gaming site built with Phaser 3, featuring a basic game and interactive elements.",
    highlights: [
      "Developed a basic game using Phaser 3 framework",
      "Implemented interactive elements and animations",
      "Gained experience in game development and web integration",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Phaser 3"],
    image: publicUrl("projects/gaming.jpg"),
    url: "https://samshatan.github.io/Game-Dev-Learning/index.html",
  },
  {
    title: "Parcel — P2P Shipping Platform",
    guild: "Full-Stack Team Project · Team of 6",
    details: "A peer-to-peer shipping platform. Led a six-person team, wrote the API contract for 40+ endpoints, and built core backend modules.",
    highlights: [
      "Built OTP login with Redis, JWT access/refresh rotation and revocation, and shipment and payment APIs",
      "Implemented the Razorpay payment flow with webhook signature verification; confirmed payment triggers courier booking",
    ],
    tech: ["React", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Redis", "Razorpay"],
    image: publicUrl("projects/parcel.jpg"),
    url: "https://www.officialparcel.com",
  },
  {
    title: "Brick Our House",
    guild: "Web and Mobile Application",
    details: "A property-focused website and mobile application for exploring and managing house-building and related services, available on the web and Google Play.",
    highlights: [
      "Built and deployed the Brick Our House website",
      "Developed and published the companion application on Google Play",
      "Created a consistent experience across web and mobile platforms",
    ],
    tech: ["React", "React Native", "Tailwind CSS", "Node.js", "MongoDB"],
    image: publicUrl("projects/brick.jpg"),
    url: "https://www.brickourhouse.com",
  }
];
