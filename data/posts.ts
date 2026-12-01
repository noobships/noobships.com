export interface PostBlock {
  type: "p" | "h2" | "quote" | "list"
  text?: string
  items?: string[]
}

export interface BlogPost {
  slug: string
  title: string
  date: string
  readingTime: string
  summary: string
  blocks: PostBlock[]
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "always-better-than-the-last",
    title: "Always Better Than the Last",
    date: "Dec 2026",
    readingTime: "4 min read",
    summary:
      "My core operating principle: sitting at the intersection of design and engineering, refusing to plateau, and making every next release noticeably sharper than the previous one.",
    blocks: [
      {
        type: "p",
        text: "Most people pick one side of the room early. Either you become the designer who cares about spacing, rhythm, and visual taste, or you become the engineer who cares about architecture, state, and latency. I never fit cleanly into just one of those boxes.",
      },
      {
        type: "p",
        text: "I think visually like a designer and structurally like an engineer. When I open Figma, I am already thinking about component boundaries, keyboard focus, and how data streams in. When I open an editor, I am already feeling whether a transition is 40ms too sluggish or whether a label adds clutter the eye should never have to parse.",
      },
      {
        type: "h2",
        text: "The one rule I actually build by",
      },
      {
        type: "p",
        text: "If I had to reduce everything about how I work down to a single rule, it is this: whatever I build next has to be clearly better than what I built last. Not slightly rearranged. Not trendier for a week. Measurably sharper in taste, engineering quality, and usefulness.",
      },
      {
        type: "quote",
        text: "A flat line means you stopped paying attention. The only standard worth chasing is a curve that keeps bending up.",
      },
      {
        type: "p",
        text: "That is why I put an upward curve right on the homepage of this site. It is not a vanity chart. It is a public constraint. Every chapter has to earn a higher point than the one before it.",
      },
      {
        type: "h2",
        text: "What compounding looks like in practice",
      },
      {
        type: "p",
        text: "Looking back across the last four years, every jump happened the moment I stopped repeating what already felt comfortable:",
      },
      {
        type: "list",
        items: [
          "In 2022, I obsessed over craft fundamentals and production design systems across Ant Design, Material 3, Polaris, and Carbon.",
          "In 2023, I got tired of good designs breaking during handoff, so I co-founded DNDEV and started owning both the pixels and the full-stack code.",
          "In 2024, I stepped up as Lead Software Design Engineer at GYB Commerce, leading a cross-functional team of designers and engineers across fintech, marketplaces, and mobile apps for clients in four countries with a 100% satisfaction rate.",
          "In 2025, I finished my CS degree and shifted from client work to building in public: launching ReacherX (selected for the Convex Open Source Program) and publishing shadcn-echarts, which now powers the curve on this page.",
          "In 2026, I went deep into AI-native software, shipping generative UI features like AI Graphs, building Astra 2.0 for internal on-demand analytics, and earning Microsoft Certified: Azure AI Engineer Associate.",
        ],
      },
      {
        type: "h2",
        text: "Why the details are never cosmetic",
      },
      {
        type: "p",
        text: "When you care about making the next version better than the last, you stop treating polish as an afterthought at the end of a sprint. Fast load times are design. Clean typographic hierarchy is engineering. Subtle audio feedback when you interact with a control is not decoration; it is how software stops feeling dead.",
      },
      {
        type: "p",
        text: "That is the bar for this site, for the open-source tools I ship, and for whatever team I join next. Strip away the noise, keep what earns its keep, and raise the standard again on the next commit.",
      },
    ],
  },
]

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug)
}
