import type { PostBlock } from "./posts"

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
  role: string
  readingTime: string
  coverLines: readonly string[]
  highlight?: string
  metrics: string[]
  tags: string[]
  links: { label: string; href: string }[]
  featured?: boolean
  blocks: PostBlock[]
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
  "Product designer and engineer with 4+ years taking software from early concepts and Figma systems to production code.",
  "One standard guides everything I build: every next release should be meaningfully better than the last.",
] as const

export const CURVE_MILESTONES: CurveMilestone[] = [
  {
    id: "2022",
    period: "2022",
    score: 2,
    title: "UI/UX & Design Systems",
    org: "GYB Commerce · Upwork",
    delta: "Foundation",
    summary:
      "Built production design systems across Ant Design, Material 3, Polaris, and Carbon while taking on international freelance work.",
    proof: ["Design Systems", "Figma", "International Clients"],
  },
  {
    id: "2023",
    period: "2023",
    score: 5,
    title: "Co-Founder, Design + Code",
    org: "DNDEV",
    delta: "End-to-End",
    summary:
      "Co-founded DNDEV to close the gap between Figma handoff and production code, shipping full-stack products with repeat referrals.",
    proof: ["Co-Founder", "Full-Stack", "Repeat Clients"],
  },
  {
    id: "2024",
    period: "2024",
    score: 12,
    title: "Lead Software Design Engineer",
    org: "GYB Commerce",
    delta: "Team Lead",
    summary:
      "Led a cross-functional team of 4 shipping SAPPAY fintech, marketplaces, LMS, and mobile apps across four countries at 100% satisfaction.",
    proof: ["100% Satisfaction", "4 Countries", "Team of 4"],
  },
  {
    id: "2025",
    period: "2025",
    score: 26,
    title: "Open Source Founder & CS Graduate",
    org: "ReacherX · shadcn-echarts",
    delta: "Open Source",
    summary:
      "Graduated BS CS, launched ReacherX (selected for the Convex Open Source Program), and shipped shadcn-echarts (~300 weekly npm downloads).",
    proof: ["Convex OSS Program", "50+ Stars", "~300/wk npm"],
  },
  {
    id: "2026",
    period: "2026",
    score: 56,
    title: "AI Product & Internal Tooling",
    org: "ImagineArt (formerly Vyro)",
    delta: "AI-Native",
    summary:
      "Shipped AI Graphs for Chatly, built Astra 2.0 internal analytics, and earned Microsoft Certified: Azure AI Engineer Associate.",
    proof: ["Azure AI Certified", "AI Graphs", "Astra 2.0"],
  },
  {
    id: "next",
    period: "Next",
    score: 100,
    title: "Sharper Craft, Bigger Impact",
    org: "What's Next",
    delta: "Always Up",
    summary:
      "Looking for a high-craft team where design engineering, product taste, and AI-native systems compound together.",
    proof: ["Design Engineering", "AI Products"],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: "reacherx",
    name: "ReacherX",
    tagline: "Open-source Go-To-Market stack with built-in AI agent memory",
    description:
      "People search, CRM, and outreach with native X and LinkedIn workflows, powered by persistent AI agent memory on Convex.",
    year: "2025 – Present",
    role: "Founder · Design & Engineering",
    readingTime: "3 min read",
    coverLines: ["ReacherX", "GTM with memory."],
    highlight: "Convex Open Source Program",
    metrics: ["50+ GitHub stars", "16+ forks", "Convex OSS"],
    tags: ["Next.js", "TypeScript", "Convex", "AI Agents", "RAG"],
    links: [
      { label: "Live", href: "https://reacherx.com" },
      { label: "GitHub", href: "https://github.com/VecterAI/reacher-x" },
    ],
    featured: true,
    blocks: [
      {
        type: "p",
        text: "Outbound and Go-To-Market tools usually force teams to stitch together four disconnected products: one for people search, one for CRM records, one for X or LinkedIn outreach, and another layer of prompts that forgets context after every session. ReacherX brings those workflows into one open-source stack with persistent AI agent memory built into the core.",
      },
      {
        type: "h2",
        text: "The problem",
      },
      {
        type: "p",
        text: "Most AI outreach tools treat every prospect interaction as a stateless prompt. Context from previous replies, notes, and social activity gets lost across tabs, making messages feel generic and forcing founders to repeat the same research manually.",
      },
      {
        type: "h2",
        text: "Architecture and product craft",
      },
      {
        type: "list",
        items: [
          "Unified people search, CRM views, and native X and LinkedIn outreach inside one keyboard-friendly Next.js and TypeScript workspace.",
          "Built persistent AI agent memory and retrieval on top of Convex so agents retain relationship history, prospect notes, and workflow state in real time.",
          "Designed the interface from scratch to feel fast and direct rather than bloated like legacy sales CRMs.",
        ],
      },
      {
        type: "h2",
        text: "Traction and open source",
      },
      {
        type: "p",
        text: "ReacherX was selected for the Convex Open Source Program and grew organically to 50+ GitHub stars and 16+ forks. Building it in public pushed every part of my stack forward across full-stack architecture, agent memory design, and product positioning.",
      },
    ],
  },
  {
    id: "shadcn-echarts",
    name: "shadcn-echarts",
    tagline: "Open-source Apache ECharts component library for shadcn/ui",
    description:
      "Composable, theme-aware Apache ECharts wrappers built for shadcn/ui with native dark/light mode and TypeScript support.",
    year: "2025 – Present",
    role: "Creator · Open Source",
    readingTime: "3 min read",
    coverLines: ["shadcn-echarts", "Charts for shadcn/ui."],
    metrics: ["~300 weekly npm downloads"],
    tags: ["React", "TypeScript", "Apache ECharts", "shadcn/ui"],
    links: [
      { label: "GitHub", href: "https://github.com/devs-tool/shadcn-echarts" },
    ],
    featured: true,
    blocks: [
      {
        type: "p",
        text: "Apache ECharts is one of the strongest charting engines on the web, especially when datasets get dense or interactive. Pairing it with modern React apps built on shadcn/ui, however, usually meant writing repetitive wrapper boilerplate, wiring ResizeObservers by hand, and patching light and dark theme tokens manually.",
      },
      {
        type: "h2",
        text: "Why I built it",
      },
      {
        type: "p",
        text: "After building charting features across internal analytics tools and client products, I wanted ECharts components that matched shadcn/ui ergonomics: clean copy-pasteable primitives, full TypeScript typing, and automatic synchronization with CSS variables across light and dark modes.",
      },
      {
        type: "h2",
        text: "Key design decisions",
      },
      {
        type: "list",
        items: [
          "Composable React wrappers around ECharts core so teams keep full access to native ECharts options without fighting an opaque abstraction.",
          "Theme-aware color tokens and responsive resizing wired in by default so charts stay crisp when themes toggle or containers resize.",
          "Zero-friction installation aligned with shadcn/ui conventions and strict TypeScript definitions.",
        ],
      },
      {
        type: "h2",
        text: "Adoption",
      },
      {
        type: "p",
        text: "The package sits at around 300 weekly npm downloads and continues to be used in production dashboards and generative UI workflows where teams need ECharts power with shadcn/ui polish.",
      },
    ],
  },
  {
    id: "astra-2",
    name: "Astra 2.0",
    tagline: "Internal AI analytics platform for custom on-demand dashboards",
    description:
      "Built at ImagineArt / Chatly so any employee across the organization can generate custom analytics dashboards in natural language without waiting on engineering sprints.",
    year: "2026",
    role: "Product & Engineering · ImagineArt",
    readingTime: "3 min read",
    coverLines: ["Astra 2.0", "On-demand analytics."],
    metrics: ["Internal AI Tooling", "Generative Dashboards"],
    tags: ["Next.js", "Vercel AI SDK", "Generative UI", "Data Viz"],
    links: [
      {
        label: "Early Demo",
        href: "https://www.youtube.com/watch?v=8yJy839orQw",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Internal product and growth teams constantly wait in line for one-off analytics views. Every new question turns into a ticket for engineering or data, slowing down decisions that should take minutes.",
      },
      {
        type: "h2",
        text: "The goal",
      },
      {
        type: "p",
        text: "At ImagineArt and Chatly, I built Astra 2.0 so anyone inside the company can describe the metric breakdown they need in plain English and get a live, custom dashboard rendered directly in the browser.",
      },
      {
        type: "h2",
        text: "How it works",
      },
      {
        type: "list",
        items: [
          "Natural-language interface powered by the Vercel AI SDK that translates team questions into structured queries and dashboard layouts.",
          "Generative UI components that render clean, legible charts and summary views rather than raw tables or markdown dumps.",
          "Built with Next.js so employees can iterate on follow-up questions and refine views without writing SQL or waiting for a sprint cycle.",
        ],
      },
      {
        type: "h2",
        text: "Impact",
      },
      {
        type: "p",
        text: "Astra 2.0 turned internal analytics from a bottleneck into a self-serve workflow and directly informed my later work on agentic internal tooling at Chatly.",
      },
    ],
  },
  {
    id: "ai-graphs",
    name: "AI Graphs",
    tagline: "Generative UI charting feature built for Chatly",
    description:
      "Designed and shipped an interactive generative UI feature for Chatly that turns prompts and live context into clean, editable visual graphs directly inside the product.",
    year: "2026",
    role: "Product Design & Engineering · Chatly",
    readingTime: "3 min read",
    coverLines: ["AI Graphs", "Generative charts."],
    metrics: ["Chatly", "Generative UI"],
    tags: ["Product Design", "Generative UI", "React", "TypeScript"],
    links: [],
    blocks: [
      {
        type: "p",
        text: "Chat interfaces are great for reasoning and synthesis, but walls of text break down fast when a user asks for trends, comparisons, or quantitative breakdowns. AI Graphs was designed and shipped inside Chatly to turn structured answers into interactive charts right inside the conversation.",
      },
      {
        type: "h2",
        text: "Designing generative UI that feels native",
      },
      {
        type: "p",
        text: "The hardest part of generative UI is restraint. If generated charts look cluttered, inconsistent with the host app, or impossible to tweak after generation, users ignore them. We focused on clean defaults, predictable visual hierarchy, and direct editability.",
      },
      {
        type: "list",
        items: [
          "Translates user prompts and live conversation context directly into structured chart specs rendered inline inside Chatly.",
          "Supports clean visual styling and direct edits so users can refine outputs instead of re-prompting from scratch.",
          "Built tightly between product design and React/TypeScript engineering so transitions, spacing, and empty states felt cohesive with the rest of Chatly.",
        ],
      },
      {
        type: "h2",
        text: "Takeaway",
      },
      {
        type: "p",
        text: "Shipping AI Graphs reinforced a pattern I now apply across every AI feature: pair model flexibility with strict, opinionated UI primitives so the output always looks intentionally designed.",
      },
    ],
  },
]

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.id === slug)
}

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
          "Building an open-source Go-To-Market stack covering people search, CRM, outreach, and native X and LinkedIn workflows with persistent AI agent memory.",
          "Selected for the Convex Open Source Program; grew organically to 50+ GitHub stars and 16+ forks.",
        ],
        skills: ["Product Development", "Full-Stack", "Convex", "AI Agents"],
      },
    ],
  },
  {
    company: "ImagineArt",
    period: "Jan 2026 – Jun 2026",
    location: "Islamabad / Remote · formerly Vyro",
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
        title: "Product Manager",
        period: "Jan 2026 – Jun 2026",
        type: "Full-time",
        location: "Islamabad, Hybrid",
        highlights: [
          "Shipped AI Graphs, a generative UI charting feature for Chatly, alongside core product releases across ImagineArt and Chatly.",
          "Built Astra 2.0, an internal AI analytics platform letting employees generate custom dashboards.",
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
    company: "DNDEV",
    period: "Jun 2022 – Present",
    location: "Remote",
    current: true,
    roles: [
      {
        title: "Co-Founder & Independent Product Designer / Engineer",
        period: "Jun 2022 – Present",
        type: "Self-employed",
        location: "Remote",
        highlights: [
          "Delivered end-to-end product design and full-stack engineering for 5–10 international clients across DNDEV and Upwork, earning repeat business and referrals.",
        ],
        skills: ["Product Design", "Next.js", "TypeScript", "Client Delivery"],
      },
    ],
  },
]

export const STACK_GROUPS = [
  {
    label: "Design",
    items: ["Figma", "Paper", "Design Systems", "v0 by Vercel"],
  },
  {
    label: "Frontend & UI",
    items: [
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "shadcn/ui",
      "Base UI",
      "UI SDK",
      "Motion",
      "Apache ECharts",
    ],
  },
  {
    label: "Backend & Data",
    items: ["Python", "Convex", "Supabase", "Hono", "pgvector"],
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
    detail: "Bachelor of Science in Computer Science, Karachi, Pakistan.",
  },
]
