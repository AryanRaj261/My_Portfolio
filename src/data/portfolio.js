import inkPreview from "../assets/img1.webp";
import gamilyPreview from "../assets/img2.webp";
import hungryTigerPreview from "../assets/img3.webp";
import foodiePreview from "../assets/foodie.webp";

export const projects = [
  {
    id: "01",
    name: "Ink Creative Studio",
    kind: "Independent interface concept",
    image: inkPreview,
    stack: ["Interface direction", "Responsive composition", "Motion studies"],
    problem: "Explore how an editorial creative-agency homepage can communicate a distinct point of view in its first screen.",
    contribution: "Visual direction, responsive component implementation and interaction styling for an independent interface exploration.",
    outcomes: [
      "Centred the agency message and primary call to action in the first view.",
      "Used layered gradients and motion to create a distinctive visual rhythm.",
      "Designed the navigation and composition to adapt across screen sizes.",
    ],
    repositoryUrl: null,
    liveUrl: null,
  },
  {
    id: "02",
    name: "Gamily",
    kind: "Independent product concept",
    image: gamilyPreview,
    stack: ["Product interface", "Responsive composition", "Interaction design"],
    problem: "Explore a gaming-discovery landing experience that feels energetic while preserving a direct route to action.",
    contribution: "Interface direction and reusable responsive frontend sections for an independent product concept.",
    outcomes: [
      "Created a landing experience with an immediate app call to action.",
      "Balanced large typography with device imagery for quick scanning.",
      "Adapted the composition for a consistent smaller-screen experience.",
    ],
    repositoryUrl: null,
    liveUrl: null,
  },
  {
    id: "03",
    name: "Hungry Tiger",
    kind: "Independent storefront concept",
    image: hungryTigerPreview,
    stack: ["Storefront interface", "Visual system", "Responsive composition"],
    problem: "Explore a product-first storefront concept that keeps the featured item and buying journey visible.",
    contribution: "Interface direction and frontend implementation of the landing-page sections for an independent concept.",
    outcomes: [
      "Designed a composition that keeps purchase and contact actions easy to find.",
      "Used a warm, high-contrast palette to reinforce the food brand.",
      "Created reusable navigation and call-to-action patterns for the storefront.",
    ],
    repositoryUrl: null,
    liveUrl: null,
  },
  {
    id: "04",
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
    liveUrl: null,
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
