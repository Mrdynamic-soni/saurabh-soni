/**
 * Single source of truth for every piece of copy on the site.
 * Sections read from here so content changes never touch layout code.
 */

export const site = {
  url: "https://saurabhsoni.vercel.app",
  name: "Saurabh Soni",
  title: "Senior Software Engineer",
  altTitle: "Full-Stack Software Engineer",
  location: "Bengaluru, India",
  email: "ssoni5930@gmail.com",
  description:
    "Saurabh Soni is a Senior Software Engineer specializing in full-stack web, mobile, backend, and cloud systems using React, React Native, Next.js, Python, Node.js, PostgreSQL, and AWS.",
} as const;

export const links = {
  linkedin: "https://www.linkedin.com/in/saurabh-soni-48a567166/",
  github: "https://github.com/Mrdynamic-soni",
  email: `mailto:${site.email}`,
  /** Viewer page that renders the PDF inline with a download action. */
  resume: "/resume",
  /** The PDF itself, served same-origin from public/ — no third-party redirect. */
  resumeFile: "/resume/Saurabh_Soni.pdf",
} as const;

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

export const hero = {
  headline: "Senior Software Engineer",
  statement:
    "I build scalable web, mobile, and backend systems—from product architecture and APIs to production releases.",
  proofPoints: [
    { value: "3+ Years", label: "Professional experience" },
    { value: "Full-Stack", label: "Engineering ownership" },
    { value: "Web · Mobile · Backend", label: "Systems shipped" },
  ],
} as const;

export const about = {
  paragraphs: [
    "I’m a Senior Software Engineer focused on building and shipping production-grade software across web, mobile, and backend systems.",
    "I’ve worked across startups and enterprise software, owning features end-to-end—from database design and backend APIs to React/React Native interfaces, cloud infrastructure, integrations, and production releases.",
    "My recent work includes building an Events & Calendar platform with Google Calendar integration, taking Stripe billing from proof-of-concept to production, developing cross-platform mobile/web infrastructure, and architecting enterprise licensing systems for multi-tenant environments.",
    "I enjoy working on problems where product requirements, system design, and engineering execution intersect.",
  ],
  education: {
    degree: "B.Tech — Electronics & Communication Engineering",
    institution: "MMMUT Gorakhpur",
    detail: "2023 · CGPA 7.51/10",
  },
} as const;

export const expertise = [
  {
    title: "Product Engineering",
    description:
      "Owning features end-to-end, from requirements and data modelling through to the production release.",
  },
  {
    title: "Web & Mobile",
    description:
      "React, React Native, and Next.js applications built on a shared architecture across platforms.",
  },
  {
    title: "Backend & APIs",
    description:
      "Python, Node.js, and GraphQL/REST services designed around clear contracts and reliable data.",
  },
  {
    title: "Cloud & Infrastructure",
    description:
      "AWS and Firebase infrastructure, authentication, integrations, and platform release pipelines.",
  },
] as const;

export type Experience = {
  company: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "CoachLogik",
    role: "Senior Software Engineer",
    location: "Bengaluru",
    period: "Feb 2026 — Aug 2026",
    summary:
      "Coaching platform spanning web and mobile — scheduling, billing, and white-label product delivery.",
    highlights: [
      "Launched the Events & Calendar platform as a net-new product pillar in approximately 4 months, enabling coach-athlete scheduling with recurring and multi-day events, attendee authorization, FreeBusy conflict detection, and Google Calendar OAuth synchronization.",
      "Took Stripe billing from POC to production in approximately 6 weeks, enabling mobile monetization through payments, card management, invoice retries, multi-currency pricing, and connected-account charges.",
      "Enabled the Team Aita white-label launch across 2 app stores, rebuilding authentication/onboarding, Movement Library, video annotation, and mobile design-system infrastructure while resolving 16 customer-reported production issues.",
      "Expanded product capabilities across web and mobile through shared Movement Library architecture, Firebase push notifications, PWA support, deep linking, and platform-specific release infrastructure.",
    ],
    stack: [
      "React Native",
      "React",
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "GraphQL",
      "PostgreSQL",
      "AWS",
      "Firebase",
      "Stripe",
    ],
  },
  {
    company: "Securonix",
    role: "Software Engineer",
    location: "Bengaluru",
    period: "Jul 2024 — Mar 2026",
    summary:
      "Enterprise security software — owned the licensing platform behind customer and MSSP provisioning.",
    highlights: [
      "Owned a Python/Flask License Management Platform that automated license provisioning and lifecycle management for enterprise customers and MSSP partners.",
      "Architected a multi-tenant licensing system supporting hierarchical license distribution and white-label deployments with isolated customer-level configurations.",
      "Replaced hard-coded product configurations with a dynamic Category → Feature → Attribute licensing model, enabling flexible license packages without application-level configuration changes.",
      "Designed Hybrid Licensing to support multiple product subscriptions within a single license, simplifying licensing for customers with diverse product portfolios.",
      "Recognized with the Rising Star of the Year and Best Performer of the Quarter awards.",
    ],
    stack: [
      "Python",
      "Flask",
      "MySQL",
      "REST APIs",
      "AWS",
      "JavaScript",
      "Linux",
    ],
  },
  {
    company: "Zoca / TimelyAI",
    role: "Software Engineer",
    location: "Bengaluru",
    period: "Apr 2023 — Jul 2024",
    summary:
      "AI-powered mobile product — backend services, authentication, and background processing.",
    highlights: [
      "Built backend services for a React Native AI-powered application, owning authentication, core workflows, integrations, and production features across the mobile platform.",
      "Designed a multi-device authentication system supporting concurrent sessions and controlled session lifecycle management.",
      "Re-architected background processing using AWS Lambda and scheduled workflows, reducing application load time by approximately 40%.",
      "Integrated Sendbird and MoEngage for messaging, notifications, and automated onboarding workflows.",
    ],
    stack: [
      "React Native",
      "Node.js",
      "Express",
      "AWS Lambda",
      "MongoDB",
      "JavaScript",
      "Python",
    ],
  },
];

export const skills = [
  { group: "Languages", items: ["C++", "Python", "TypeScript", "JavaScript"] },
  {
    group: "Frontend",
    items: ["React", "React Native", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    group: "Backend",
    items: ["Node.js", "NestJS", "Flask", "FastAPI", "GraphQL", "REST APIs"],
  },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB"] },
  {
    group: "Cloud & Infrastructure",
    items: ["AWS", "Lambda", "S3", "Firebase", "Linux"],
  },
  {
    group: "Engineering",
    items: [
      "System Design",
      "API Design",
      "Authentication",
      "Payments",
      "Multi-Tenant Systems",
      "Database Design",
    ],
  },
] as const;

export type Project = {
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  live?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    name: "Techvaa",
    tagline: "Business Website",
    description:
      "Built and optimized a responsive business website using Next.js, React, TypeScript, Tailwind CSS, and technical SEO.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "SEO"],
    live: "https://www.techvaa.com/",
  },
  {
    name: "Encase.ai",
    tagline: "AI Interview Platform",
    description:
      "Developed platform features using Next.js, NestJS, PostgreSQL, and REST/GraphQL APIs.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "REST", "GraphQL"],
    live: "https://encase.ai/home-page",
  },
  {
    name: "SkillClock",
    tagline: "Productivity Platform",
    description:
      "Built a full-stack productivity platform for tracking learning time, goals, and activity using React, TypeScript, Supabase, PostgreSQL, and Tailwind CSS.",
    stack: ["React", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    live: "https://skill-clock.vercel.app/",
    repo: "https://github.com/Mrdynamic-soni/skill-clock",
  },
  {
    name: "Zelvyn",
    tagline: "Creator Marketplace",
    description:
      "Building a marketplace connecting artists with clients using Next.js, TypeScript, NestJS, PostgreSQL, and AWS.",
    stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "AWS"],
    live: "https://zelvyn.vercel.app/",
    repo: "https://github.com/zelvyn/landing-page",
  },
];

export const achievements = [
  {
    title: "Rising Star of the Year",
    context: "Securonix",
    kind: "Award",
  },
  {
    title: "Best Performer of the Quarter",
    context: "Securonix",
    kind: "Award",
  },
  {
    title: "520+ LeetCode Problems Solved",
    context: "Data structures & algorithms",
    kind: "Practice",
  },
  {
    title: "Winner — RoboKirti Robotics Competition",
    context: "Robotics",
    kind: "Competition",
  },
  {
    title: "Winner — University Sketching Competition",
    context: "MMMUT Gorakhpur",
    kind: "Competition",
  },
] as const;

export const beyondCode = [
  {
    title: "Photography",
    description:
      "Shooting and editing outside work — mostly street, travel, and long-exposure frames.",
  },
  {
    title: "Robotics & Hardware",
    description:
      "Building small robots and electronics projects, where firmware meets physical constraints.",
  },
] as const;

export const contact = {
  heading: "Let’s build something useful.",
  supporting:
    "I’m open to interesting engineering problems, product-focused teams, and opportunities to build scalable systems.",
} as const;
