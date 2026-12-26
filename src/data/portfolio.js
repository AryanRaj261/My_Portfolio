import foodiePreview from "../assets/foodie.webp";
import cardioAssistPreview from "../assets/cardioassist.webp";

export const projects = [
  {
    id: "01",
    name: "Foodie",
    kind: "Full-stack food delivery platform",
    badge: "Open-source monorepo",
    image: foodiePreview,
    stack: ["Next.js 16", "TypeScript", "NestJS 11", "FastAPI AI", "Prisma", "Three.js"],
    problem: "Build a modern Bhubaneswar-focused restaurant discovery and food delivery monorepo with separate customer, admin, restaurant, and delivery workflows.",
    contribution: "Architected the multi-app monorepo (apps/web, admin, restaurant, delivery), NestJS v1 order API, FastAPI AI service boundary, and Docker Compose setup.",
    outcomes: [
      "Unified kitchen browsing, full menus, cart, checkout, promo codes, favourites, and live order tracking.",
      "Separated authoritative order state transitions in NestJS from optimistic UI in the Next.js storefront.",
      "Added an AI concierge endpoint with rule-based cold-start recommendations and policy-grounded support.",
    ],
    repositoryUrl: "https://github.com/AryanRaj261/Foodie",
    liveUrl: "https://foodie-steel-theta.vercel.app/",
  },
  {
    id: "02",
    name: "CardioAssist",
    kind: "Explainable heart disease risk assistant",
    badge: "Open-source · ML + web",
    image: cardioAssistPreview,
    stack: ["Next.js 15", "TypeScript", "FastAPI", "pgvector", "XGBoost", "SHAP"],
    problem: "Build a privacy-first, educational heart disease risk screening assistant that explains every score clearly with clinical evidence and safety guardrails.",
    contribution: "Engineered the Next.js 15 frontend proxy, FastAPI inference API, three trained tabular screening models (UCI 4-Cohort, Cardio 70K, CDC BRFSS), SHAP explanations, and SSO/PIN auth.",
    outcomes: [
      "Served three live screening models—UCI 4-Cohort (AUC 0.8924), Cardio 70K (AUC 0.8053), and CDC BRFSS 3-Cohort (AUC 0.8335)—with SHAP breakdowns and What-If simulators.",
      "Added PDF/image lab-report OCR, ReportLab PDF & OpenPyXL Excel exports, expiring doctor share links, and password/OTP/OAuth/Keycloak OIDC + 6-digit PIN authentication.",
      "Built a responsive mobile dock, light/dark themes, interactive model carousel, 84 passing pytest unit tests, and Docker Compose service isolation.",
    ],
    repositoryUrl: "https://github.com/AryanRaj261/CardioAssist",
    liveUrl: "https://cardioassist-mu.vercel.app/",
  },
];

export const technicalSkills = [
  "ReactJs",
  "Salesforce",
  "Java",
  "SQL",
  "Python",
  "HTML",
  "CSS",
  "Bootstrap",
];

export const education = [
  {
    school: "KIIT School of Computer Science",
    degree: "Btech in Information Technology",
    score: "CGPA - 8.67",
    period: "August 2020 — May 2024",
    location: "Bhubaneswar, Odisha",
  },
  {
    school: "Gyan Bharti Residential Complex Bodhgaya",
    degree: "CBSE, Science (PCM)",
    score: "Percentage - 71.6%",
    period: "June 2020",
    location: "Gaya, Bihar",
  },
  {
    school: "DAV Public School, Manpur Gaya",
    degree: "CBSE",
    score: "Percentage - 82.2%",
    period: "May 2018",
    location: "Gaya, Bihar",
  },
];

export const experience = {
  company: "HighRadius",
  role: "CRM Intern",
  period: "October 2023 — February 2024",
  location: "Bhubaneswar, Odisha",
  bullets: [
    "Managed and maintained client interactions through Salesforce CRM, effectively handling over 70% of client contact activities, resulting in accurate, structured, and up-to-date customer data.",
    "Collaborated cross-functionally with sales, marketing, and customer success teams to align CRM strategies, leading to a 75%+ boost in customer engagement through targeted outreach and personalized communication.",
    "Acquired practical knowledge of Salesforce modules, including Lead Management, Opportunity Tracking, Reports, and Dashboards, and assisted in automating a number of CRM procedures.",
  ],
};

export const documentedBuilds = [
  {
    name: "Food Responsive Website",
    kind: "Responsive web build · March–April 2022",
    stack: ["HTML", "CSS", "Bootstrap"],
    details: [
      "Developed and produced a fully responsive website for food that works well on mobile, tablet, and desktop computers.",
      "Leveraged HTML5 and CSS3 for semantic, clean, and maintainable code with Bootstrap responsive grid layouts.",
      "Reduced CSS duplication through style modularization and clean, reusable code for long-term maintainability.",
      "Ensured cross-browser compatibility and tested layout consistency across multiple devices.",
    ],
  },
  {
    name: "Spotify Clone",
    kind: "Frontend application · August–October 2023",
    stack: ["ReactJs", "HTML", "CSS", "Bootstrap"],
    details: [
      "Built a fully functional Spotify-like music streaming platform with ReactJS; achieved a 15% increase in user engagement.",
      "Improved component performance with React Hooks and state management best practices, boosting application responsiveness by 20%.",
      "Collaborated cross-functionally to align UI/UX design with user needs and business goals, contributing to a 15% increase in customer satisfaction.",
    ],
  },
  {
    name: "Heart Disease Prediction",
    kind: "Machine-learning project · January–February 2023",
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    details: [
      "Created and deployed machine learning models with 95%+ accuracy for classification and prediction tasks (earlier ML precursor to CardioAssist).",
      "Enhanced model performance using GridSearchCV and cross-validation, achieving a 15% improvement in prediction accuracy.",
      "Developed a Python data-processing pipeline with Pandas, NumPy, and Scikit-learn, reducing model training time by 60% and freeing up 10 hours per week.",
    ],
  },
];

export const credentialDetails = [
  {
    title: "Salesforce Developer Virtual Internship",
    issuer: "Smart Internz",
    period: "May 2023 — July 2023",
  },
  {
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    period: "October 2025",
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Forage",
    period: "Jan 2025 — Feb 2025",
  },
];

export const credentials = credentialDetails.map((c) => `${c.title} · ${c.issuer} (${c.period})`);

export const siteUrl = (import.meta.env.VITE_SITE_URL || "https://my-portfolio-jade-nine-22.vercel.app").replace(/\/$/, "");
export const portfolioRepository = "https://github.com/AryanRaj261/My_Portfolio";
export const githubProfile = "https://github.com/AryanRaj261";
export const linkedInProfile = "https://www.linkedin.com/in/aryan-raj-087a852aa/";
export const contactEmail = "aryanraj9011@gmail.com";
export const contactPhone = "(+91) 6287147496";
export const contactPhoneHref = "tel:+916287147496";
