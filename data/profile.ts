export interface CurveMilestone {
  id: string
  period: string
  score: number
  title: string
  org: string
  delta: string
  summary: string
  proof: string[]
}

export interface ProjectItem {
  id: string
  name: string
  tagline: string
  description: string
  year: string
  highlight?: string
  metrics: string[]
  tags: string[]
  links: { label: string; href: string }[]
  featured?: boolean
}

export interface ExperienceRole {
  title: string
  period: string
  type: string
  location: string
  highlights: string[]
  skills: string[]
}

export interface ExperienceCompany {
  company: string
  period: string
  location: string
  current?: boolean
  roles: ExperienceRole[]
}

export interface AchievementItem {
  id: string
  category: "Certification" | "Open Source" | "Education"
  title: string
  issuer: string
  period: string
  detail: string
  href?: string
}

export const TAGLINES = [
  "Product Designer & Engineer.",
  "Creative like a designer. Logical like an engineer.",
  "Every iteration, better than the last.",
  "Design systems, full-stack & AI agents.",
] as const

export const BIO_PARAGRAPHS = [
  "I sit at the intersection of design and engineering — creative like a product designer, systematic like a software engineer. Over 4+ years, I have taken products end-to-end from strategy and Figma design systems to production code and distribution.",
  "My core principle is simple: whatever I ship next must be meaningfully better than what I shipped last. A curve that only moves up.",
] as const

export const CURVE_MILESTONES: CurveMilestone[] = [
  {
    id: "2022",
    period: "2022",
    score: 22,
    title: "UI/UX & Freelance Foundations",
    org: "GYB Commerce · Upwork",
    delta: "Basecamp",
    summary:
      "Started crafting production interfaces and design systems (Ant Design, Material 3, Polaris, Carbon) while taking on international freelance builds.",
    proof: ["Design Systems", "Figma", "International Clients"],
  },
  {
    id: "2023",
    period: "2023",
    score: 38,
    title: "Design + Full-Stack Agency Co-Founder",
    org: "DNDEV",
    delta: "+73% scope",
    summary:
      "Co-founded DNDEV to bridge the gap between design handoff and engineering execution — delivering end-to-end products with repeat referrals.",
    proof: ["Co-Founder", "End-to-End Delivery", "Repeat Clients"],
  },
  {
    id: "2024",
    period: "2024",
    score: 56,
    title: "Lead Software Design Engineer",
    org: "GYB Commerce",
    delta: "Team Lead",
    summary:
      "Led a cross-functional team of 4 (designers + engineers) shipping SAPPAY fintech, LMS, marketplace, and mobile apps across UK, US, France, and Saudi Arabia.",
    proof: ["100% Client Satisfaction", "4 Countries", "Led Team of 4"],
  },
  {
    id: "2025",
    period: "2025",
    score: 76,
    title: "Open Source Founder & CS Graduate",
    org: "ReacherX · shadcn-echarts · DUET",
    delta: "OSS & Founder",
    summary:
      "Graduated BS Computer Science, launched ReacherX (selected for the Convex Open Source Program), and published shadcn-echarts (~300 weekly npm downloads).",
    proof: ["Convex OSS Program", "50+ GitHub Stars", "~300 Weekly npm"],
  },
  {
    id: "2026",
    period: "2026",
    score: 92,
    title: "AI Product & Internal Tooling",
    org: "ImagineArt · Vyro · Chatly",
    delta: "AI-Native",
    summary:
      "Shipped AI Graphs generative UI and built Astra 2.0 internal AI analytics. Earned Microsoft Certified: Azure AI Engineer Associate.",
    proof: ["Azure AI Certified", "AI Graphs", "Astra 2.0"],
  },
  {
    id: "next",
    period: "Next",
    score: 100,
    title: "Sharper Craft, Bigger Impact",
    org: "Your Team?",
    delta: "Always Up",
    summary:
      "Looking for a high-craft team where design engineering, product taste, and AI-native systems compound together.",
    proof: ["Open to Roles", "Design Engineering", "AI Products"],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: "reacherx",
    name: "ReacherX",
    tagline: "Open-source Go-To-Market stack with built-in AI agent memory",
    description:
      "People search, CRM, and multi-channel outreach with X/Twitter and LinkedIn built right in — powered by persistent AI agent memory and real-time Convex workflows.",
    year: "2025 – Present",
    highlight: "Convex Open Source Program",
    metrics: ["50+ GitHub stars", "16+ forks", "Convex OSS"],
    tags: ["Next.js", "TypeScript", "Convex", "AI Agents", "RAG"],
    links: [
      { label: "Live", href: "https://reacherx.com" },
      { label: "GitHub", href: "https://github.com/VecterAI/reacher-x" },
    ],
    featured: true,
  },
  {
    id: "shadcn-echarts",
    name: "shadcn-echarts",
    tagline: "Open-source Apache ECharts component library for shadcn/ui",
    description:
      "Composable, theme-aware Apache ECharts wrappers built for shadcn/ui with native dark/light mode and TypeScript support. Powers the Upward Curve chart right on this page.",
    year: "2025 – Present",
    highlight: "Powers this site",
    metrics: ["~300 weekly npm downloads"],
    tags: ["React", "TypeScript", "Apache ECharts", "shadcn/ui"],
    links: [
      { label: "GitHub", href: "https://github.com/devs-tool/shadcn-echarts" },
    ],
    featured: true,
  },
  {
    id: "astra-2",
    name: "Astra 2.0",
    tagline: "Internal AI analytics platform for custom on-demand dashboards",
    description:
      "Built at ImagineArt / Chatly so any employee across the organization can generate custom analytics dashboards in natural language without waiting on engineering sprints.",
    year: "2026",
    metrics: ["Internal AI Tooling", "Generative Dashboards"],
    tags: ["Next.js", "Vercel AI SDK", "Generative UI", "Data Viz"],
    links: [
      {
        label: "Early Demo",
        href: "https://www.youtube.com/watch?v=8yJy839orQw",
      },
    ],
  },
  {
    id: "ai-graphs",
    name: "AI Graphs",
    tagline: "Generative UI charting feature shipped at ImagineArt",
    description:
      "Designed and shipped an interactive generative UI experience that turns prompts and live context into clean, manipulable visual graphs inside the product.",
    year: "2026",
    metrics: ["Production Feature", "Generative UI"],
    tags: ["Product Design", "Generative UI", "React", "TypeScript"],
    links: [],
  },
]

export const EXPERIENCES: ExperienceCompany[] = [
  {
    company: "ReacherX",
    period: "Sep 2025 – Present",
    location: "Karachi, Pakistan",
    current: true,
    roles: [
      {
        title: "Founder",
        period: "Sep 2025 – Present",
        type: "Self-employed",
        location: "Karachi, Pakistan",
        highlights: [
          "Building the open-source Go-To-Market stack — people search, CRM, outreach, and native X/Twitter & LinkedIn workflows with persistent AI agent memory.",
          "Selected for the Convex Open Source Program; grew organically to 50+ GitHub stars and 16+ forks.",
        ],
        skills: ["Product Development", "Full-Stack", "Convex", "AI Agents"],
      },
    ],
  },
  {
    company: "ImagineArt · Vyro · Chatly",
    period: "Jan 2026 – Jun 2026",
    location: "Islamabad / Remote",
    roles: [
      {
        title: "Internal Tooling (Chatly)",
        period: "Apr 2026 – Jun 2026",
        type: "Full-time",
        location: "Remote",
        highlights: [
          "Developed agentic internal tools that give the organization an unfair speed and leverage advantage.",
        ],
        skills: ["Agentic AI", "Internal Tooling", "Multi-Agent Workflows"],
      },
      {
        title: "Product Manager (ImagineArt / Vyro / Chatly)",
        period: "Jan 2026 – Jun 2026",
        type: "Full-time",
        location: "Islamabad, Hybrid",
        highlights: [
          "Shipped AI Graphs, a generative UI feature, and contributed across core product releases.",
          "Built Astra 2.0, an internal AI analytics platform letting any employee generate custom dashboards.",
        ],
        skills: ["Product Engineering", "Generative UI", "New Product Release"],
      },
    ],
  },
  {
    company: "GYB Commerce",
    period: "Jul 2022 – Aug 2025",
    location: "Karachi, Pakistan",
    roles: [
      {
        title: "Lead Software Design Engineer / Design Team Lead",
        period: "Oct 2024 – Aug 2025",
        type: "Hybrid",
        location: "Karachi, Pakistan",
        highlights: [
          "Led a cross-functional team of 4 (1–2 designers, 2–3 developers) as primary client point of contact across discovery, scoping, design, and delivery.",
          "Shipped SAPPAY fintech platform, freelance marketplace, LMS, and mobile apps for UK, US, France, and Saudi Arabia clients with a 100% satisfaction rate.",
        ],
        skills: ["Design Leadership", "Fintech", "Full-Stack Delivery"],
      },
      {
        title: "UI/UX Engineer",
        period: "Jul 2022 – Oct 2024",
        type: "Full-time",
        location: "Karachi, Pakistan",
        highlights: [
          "Architected and maintained production Figma design systems spanning Ant Design, Material Design 3, Shopify Polaris, and IBM Carbon.",
        ],
        skills: ["Design Systems", "Figma", "UI/UX Engineering"],
      },
    ],
  },
  {
    company: "DNDEV & Upwork",
    period: "Jun 2022 – Present",
    location: "Remote",
    current: true,
    roles: [
      {
        title: "Co-Founder & Freelance Product Designer / Software Engineer",
        period: "Jun 2022 – Present",
        type: "Self-employed",
        location: "Remote",
        highlights: [
          "Delivered end-to-end product design and full-stack engineering for 5–10 international clients, earning repeat business and referrals.",
        ],
        skills: ["Product Design", "Next.js", "TypeScript", "Client Delivery"],
      },
    ],
  },
]

export const STACK_GROUPS = [
  {
    label: "Design & Craft",
    items: [
      "Design Systems",
      "Figma",
      "Paper",
      "v0 by Vercel",
      "shadcn/ui",
      "Base UI",
      "UI SDK",
    ],
  },
  {
    label: "Languages & Frontend",
    items: ["TypeScript", "Python", "React", "Next.js", "Tailwind CSS", "Motion"],
  },
  {
    label: "Backend & Data",
    items: ["Convex", "Supabase", "Hono", "pgvector", "Apache ECharts"],
  },
  {
    label: "AI & Agents",
    items: [
      "Vercel Eve",
      "Vercel AI SDK",
      "AI Agents",
      "Multi-Agent Orchestration",
      "Durable Workflows",
      "RAG",
    ],
  },
] as const

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "azure-ai",
    category: "Certification",
    title: "Microsoft Certified: Azure AI Engineer Associate",
    issuer: "Microsoft",
    period: "Verified Credential",
    detail:
      "Designing and implementing end-to-end AI, NLP, computer vision, RAG, and agentic solutions on Microsoft Azure.",
  },
  {
    id: "convex-oss",
    category: "Open Source",
    title: "Convex Open Source Program",
    issuer: "Convex",
    period: "2025",
    detail:
      "Selected for the Convex Open Source Program for building ReacherX, an open-source Go-To-Market platform with AI agent memory.",
    href: "https://github.com/VecterAI/reacher-x",
  },
  {
    id: "duet-bs-cs",
    category: "Education",
    title: "BS Computer Science",
    issuer: "Dawood University of Engineering and Technology",
    period: "2021 – 2025",
    detail:
      "Bachelor of Science in Computer Science — Karachi, Pakistan.",
  },
]
