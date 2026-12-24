import foodiePreview from "../assets/foodie.webp";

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
];

export const documentedBuilds = [
  {
    name: "Food Responsive Website",
    kind: "Responsive web build · March–April 2022",
    stack: ["HTML", "CSS", "Bootstrap"],
    details: [
      "Built a responsive food website for mobile, tablet and desktop breakpoints.",
      "Used semantic HTML and reusable CSS/Bootstrap layout patterns.",
      "Tested cross-browser layout consistency and responsive behavior.",
    ],
  },
  {
    name: "Spotify Clone",
    kind: "Frontend application · August–October 2023",
    stack: ["React", "HTML", "CSS", "Bootstrap"],
    details: [
      "Built a Spotify-style music-streaming interface with React components and state management patterns.",
      "Focused on interface responsiveness and component performance.",
      "Aligned UI/UX decisions with user needs through iterative frontend work.",
    ],
  },
  {
    name: "Heart Disease Prediction",
    kind: "Machine-learning project · January–February 2023",
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    details: [
      "Built classification experiments for heart-disease prediction and data-driven analysis.",
      "Used model evaluation, GridSearchCV and cross-validation to improve experiments.",
      "Created a Python data-processing workflow for repeatable training and analysis.",
    ],
  },
];

export const credentials = [
  "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
  "Salesforce Developer Virtual Internship · Smart Internz",
  "Introduction to Data Science · Cisco Networking Academy",
];

export const siteUrl = (import.meta.env.VITE_SITE_URL || "https://my-portfolio-jade-nine-22.vercel.app").replace(/\/$/, "");
export const portfolioRepository = "https://github.com/AryanRaj261/My_Portfolio";
export const githubProfile = "https://github.com/AryanRaj261";
export const linkedInProfile = "https://www.linkedin.com/in/aryan-raj-087a852aa/";
export const contactEmail = "aryanraj9011@gmail.com";
