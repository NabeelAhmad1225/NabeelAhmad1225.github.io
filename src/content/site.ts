// All portfolio content lives here. Edit this file to update the site.

export const site = {
  name: "Nabeel Ahmad",
  role: "Software Engineer",
  location: "Lahore, Pakistan",
  email: "nabeelahmad.dev@gmail.com",
  github: "https://github.com/NabeelAhmad1225",
  linkedin: "https://www.linkedin.com/in/nabeel-ahmad-engineer/",
  resume: "/Nabeel_Ahmad_Resume.pdf",
  // Set NEXT_PUBLIC_SITE_URL to the live domain before deploying (used for SEO links).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Software engineer in Lahore, Pakistan with 4+ years of experience building full-stack web applications, Electron desktop software, and offline-first systems.",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export const glance = [
  { label: "Currently", value: "Senior Software Engineer at Pocket Systems" },
  { label: "Experience", value: "4+ years building production software" },
  { label: "Focus", value: "Full stack, Electron, offline-first systems" },
  { label: "Based in", value: "Lahore, Pakistan" },
];

export const about = {
  paragraphs: [
    "I started writing production code in 2022 as a React Native intern at Devstax, while finishing my IT degree at the University of the Punjab. Since then I've built mobile apps, web platforms, and, more recently, software that runs at the counter of a busy venue.",
    "At Savari I built the frontend of a transport and workshop management system: bookings, scheduling, quotes, GPS tracking, and the driver workflows behind them. Now at Pocket Systems I work on Ultra Club Pro, where the software has to keep taking orders and payments when the internet drops, and has to talk to printers, cash drawers, and scanners on the local network.",
    "The work I enjoy most sits where software meets real operations. A quote has to be right, a receipt has to print, and a payment can't get lost halfway. I care about getting those details right, keeping code readable for the next developer, and shipping changes that hold up in production.",
  ],
  focus: [
    "Full-stack web applications",
    "Electron desktop applications",
    "Offline-first data and SQLite sync",
    "POS, payment, and hardware integrations",
    "REST APIs and third-party integrations",
    "Performance and production reliability",
  ],
};

export type Highlight = { label: string; text: string };
export type Metric = { value: string; label: string };

export type Role = {
  company: string;
  title: string;
  dates: string;
  location?: string;
  summary?: string;
  highlights?: Highlight[];
  bullets?: string[];
  metrics?: Metric[];
  stack?: string[];
  featured?: boolean;
};

export const experience: Role[] = [
  {
    company: "Pocket Systems, LLC",
    title: "Senior Software Engineer",
    dates: "Jun 2026 – Present",
    location: "Lahore, Pakistan",
    featured: true,
    summary:
      "I work on Ultra Club Pro, a multi-club management platform for clubs, entertainment venues, and hospitality businesses, across the main application, the Electron desktop app, and the local services that run at each club station.",
    highlights: [
      {
        label: "Offline-first",
        text: "Local SQLite storage and sync for transactions, open tabs, staff data, and check-ins, so venues keep operating through internet outages.",
      },
      {
        label: "Local network",
        text: "Communication between stations, local services, and a central offline hub, plus station configuration and service health checks.",
      },
      {
        label: "Payments",
        text: "Online and offline payment and transaction workflows, POS integrations, and recovery when the connection drops mid-transaction.",
      },
      {
        label: "Hardware",
        text: "Local bridge services for receipt, kitchen, and bar printing, cash drawers, scanners, and other station devices.",
      },
      {
        label: "Delivery",
        text: "Windows packaging, installers, code signing, and automatic updates distributed through AWS S3.",
      },
      {
        label: "Reliability",
        text: "Production troubleshooting, background sync, staff data refresh, caching, and local database updates.",
      },
    ],
    stack: ["AngularJS", "Ionic", "JavaScript", "PHP", "CodeIgniter", "Electron", "SQLite", "AWS S3"],
  },
  {
    company: "Savari",
    title: "Software Engineer",
    dates: "Jan 2025 – Jun 2026",
    location: "Remote",
    featured: true,
    summary:
      "Built the frontend of Savari's Transport Management System (TMS) and Workshop Management System (WMS) for luxury transport operations, supporting 100+ daily operations.",
    metrics: [
      { value: "~40%", label: "faster page loads on Next.js dashboards" },
      { value: "~60%", label: "less manual pricing effort" },
      { value: "30+", label: "drivers on digital workflows" },
      { value: "50+", label: "vehicles coordinated in scheduling" },
    ],
    bullets: [
      "Built and maintained the full frontend in Next.js and TypeScript on REST APIs, with Node.js-backed dashboards for bookings, quotations, and operations.",
      "Developed a Smart Quotation and Pricing module with template-based pricing logic, cutting quote turnaround from hours to minutes.",
      "Designed driver workflows for work tickets, job instructions, timing logs, and defect reporting.",
      "Led development of vehicle and driver scheduling interfaces with visual allocation.",
      "Integrated real-time GPS tracking with the Google Maps API for live vehicle visibility and route monitoring.",
      "Delivered 6+ WMS modules, including maintenance scheduling, defect reporting, MOT tracking, inspections, and compliance.",
      "Optimized data operations on Neon and Convex DB, improving query performance by ~35%.",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "REST APIs", "Google Maps API", "Neon", "Convex DB"],
  },
  {
    company: "Devex IT Enterprises",
    title: "Software Developer",
    dates: "Jun 2022 – Dec 2024",
    location: "Lahore, Pakistan",
    bullets: [
      "Delivered React Native and Node.js features in an agile MERN team across 3+ production applications.",
      "Built a reusable Nuxt.js and Vue 3 component library adopted across 4+ projects, reducing UI development time by ~30%.",
      "Integrated Stripe payments, OAuth authentication, and cloud storage services.",
    ],
    stack: ["React Native", "Node.js", "Vue 3", "Nuxt.js", "Stripe"],
  },
  {
    company: "Devstax",
    title: "React Native Developer (Intern)",
    dates: "Mar 2022 – May 2022",
    location: "Lahore, Pakistan",
    bullets: [
      "Shipped 2 React Native features integrated with production REST APIs during a 6-week internship.",
    ],
  },
];

export type Project = {
  name: string;
  context: string;
  summary: string;
  role: string;
  contributions: string[];
  stack: string[];
  facts?: { label: string; value: string }[];
  link?: { href: string; label: string };
  note?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Ultra Club Pro",
    context: "Pocket Systems · 2026 – Present",
    summary:
      "A multi-club management platform for clubs, entertainment venues, and hospitality businesses, handling point-of-sale, open tabs, staff, and payments across multiple stations.",
    role: "Senior Software Engineer on the product team",
    contributions: [
      "Offline-first storage and sync with SQLite, so stations keep working without internet",
      "Electron desktop app: packaging, installers, code signing, and automatic updates",
      "Local services for receipt, kitchen, and bar printers, cash drawers, and scanners",
      "Online and offline payment and transaction workflows",
    ],
    stack: ["AngularJS", "Ionic", "PHP", "CodeIgniter", "Electron", "SQLite", "AWS S3"],
    facts: [
      { label: "Platform", value: "Web app and Windows desktop app" },
      { label: "Works offline", value: "Yes, with local sync" },
      { label: "Hardware", value: "Printers, cash drawers, scanners" },
      { label: "Domain", value: "POS, tabs, payments, staff" },
    ],
    note: "Commercial product. No public demo.",
    featured: true,
  },
  {
    name: "Savari TMS & WMS",
    context: "Savari · 2025 – 2026",
    summary:
      "Transport and workshop management for luxury transport operations: bookings, scheduling, fleet and driver management, quotes, and workshop maintenance.",
    role: "Software Engineer, led frontend development",
    contributions: [
      "Smart Quotation and Pricing module that cut manual pricing effort by ~60%",
      "Vehicle and driver scheduling for a fleet of 50+ vehicles",
      "Real-time GPS tracking with the Google Maps API",
      "Driver workflows used by 30+ drivers",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "Google Maps API", "Neon", "Convex DB"],
    facts: [
      { label: "Page load", value: "~40% faster" },
      { label: "Manual pricing", value: "~60% less effort" },
      { label: "Daily operations", value: "100+" },
      { label: "WMS modules", value: "6+" },
    ],
    link: { href: "https://savari.io/", label: "savari.io" },
    featured: true,
  },
  {
    name: "Yglot",
    context: "Immersive language learning app",
    summary:
      "A language learning app grounded in cognitive science that teaches through locally sourced media, used by 1,000+ learners.",
    role: "Built core app features and integrations",
    contributions: [
      "Fixed a critical iOS Universal Links failure within 24 hours by correcting apple-app-site-association and TestFlight entitlement files",
      "Integrated Google Sign-In, Stripe payments, and cloud storage",
    ],
    stack: ["React Native", "Stripe", "Google Sign-In", "Universal Links", "TestFlight"],
  },
  {
    name: "Fitrops",
    context: "Fitness management platform",
    summary:
      "A web app for trainers and their clients, with live one-on-one and group video sessions and multimedia sharing.",
    role: "Built the web application",
    contributions: [
      "Separate trainer and client roles and workflows",
      "Live video sessions with LiveKit",
      "Multimedia sharing between trainers and clients",
    ],
    stack: ["Nuxt.js", "Vue.js", "LiveKit"],
    link: { href: "https://app.fitrops.com/", label: "app.fitrops.com" },
  },
];

export const skills: { category: string; items: string[] }[] = [
  { category: "Frontend", items: ["React", "Next.js", "React Native", "AngularJS", "Ionic", "Vue.js", "Nuxt.js"] },
  { category: "Backend", items: ["Node.js", "Express.js", "PHP", "CodeIgniter", "REST APIs"] },
  { category: "Languages", items: ["JavaScript", "TypeScript", "PHP", "HTML5", "CSS3"] },
  { category: "Desktop", items: ["Electron"] },
  { category: "Databases", items: ["MongoDB", "SQLite", "Neon", "Convex DB"] },
  { category: "Integrations", items: ["Stripe", "Google Maps API", "LiveKit", "POS integrations"] },
  { category: "Tools", items: ["Git", "GitHub", "Jira", "Linear", "AWS S3"] },
  {
    category: "Architecture",
    items: ["Offline-first applications", "Local synchronization", "Caching", "API integrations"],
  },
];

export const education = {
  school: "University of the Punjab",
  degree: "Bachelor of Science in Information Technology",
  dates: "Dec 2019 – Dec 2023",
  location: "Lahore, Pakistan",
};
