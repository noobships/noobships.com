<!-- # [noobships.com](https://noobships.com) -->

<p>
  <picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/header/grid.svg?title=noobships.com&amp;subtitle=Monochrome+design-engineer+portfolio%2C+shadcn+registry%2C+and+personal+AI+agent.&amp;size=wide&amp;mode=dark&amp;theme=zinc&amp;font=geist" /><img alt="noobships.com header" src="https://shieldcn.dev/header/grid.svg?title=noobships.com&amp;subtitle=Monochrome+design-engineer+portfolio%2C+shadcn+registry%2C+and+personal+AI+agent.&amp;size=wide&amp;mode=light&amp;theme=zinc&amp;font=geist" /></picture>
</p>

<p>
  <a href="https://github.com/noobships/noobships.com/blob/main/LICENSE"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/github/noobships/noobships.com/license.svg?variant=outline&amp;mode=dark&amp;font=geist" /><img alt="License" src="https://shieldcn.dev/github/noobships/noobships.com/license.svg?variant=outline&amp;mode=light&amp;font=geist" /></picture></a>
  <a href="https://github.com/noobships/noobships.com"><picture><source media="(prefers-color-scheme: dark)" srcset="https://www.shieldcn.dev/github/stars/noobships/noobships.com.svg?variant=outline&amp;mode=dark&amp;font=geist" /><img alt="GitHub Stars" src="https://www.shieldcn.dev/github/stars/noobships/noobships.com.svg?variant=outline&amp;mode=light&amp;font=geist" /></picture></a>
  <a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fnoobships%2Fnoobships.com&env=NEXT_PUBLIC_GITHUB_USERNAME,NEXT_PUBLIC_SITE_NAME,NEXT_PUBLIC_SITE_HANDLE,NEXT_PUBLIC_SITE_ROLE,NEXT_PUBLIC_SITE_EMAIL,NEXT_PUBLIC_SITE_LOCATION,NEXT_PUBLIC_SITE_TIMEZONE,NEXT_PUBLIC_X_HANDLE,NEXT_PUBLIC_LINKEDIN_HANDLE&envDescription=Customize%20your%20portfolio%20identity%20and%20GitHub%20profile.%20Vercel%20AI%20Gateway%20OIDC%20is%20automatic%20on%20Vercel.&envLink=https%3A%2F%2Fgithub.com%2Fnoobships%2Fnoobships.com%2Fblob%2Fmain%2F.env.example&project-name=portfolio&repository-name=portfolio"><img alt="Deploy with Vercel" src="https://vercel.com/button" /></a>
</p>

An open-source monochrome portfolio, writing system, shadcn registry, and personal AI agent built by [Muhammad Salman Farooq](https://github.com/noobships).

Live site: [noobships.com](https://noobships.com)

## Overview

### Stack

- **Framework:** Next.js 16 (App Router, Turbopack) + React 19.3 + TypeScript
- **UI & Primitives:** Tailwind CSS v4, shadcn/ui (`base-nova` / Base UI, RTL), UI SDK (`@ui-sdk/react`)
- **AI Agent:** Vercel Eve + Vercel AI Gateway + shadcn/ui AI Elements + Streamdown + WebGPU orb (`@shadercn/orb-29`)
- **Motion & Tactile Audio:** React 19.3 `<ViewTransition>` & `<Activity>`, Motion, Torph, Skullet, Lunato, SoundCN
- **Charts & Registry:** [`shadcn-echarts`](https://github.com/devs-tool/shadcn-echarts) + custom shadcn component registry

### Features

- Strict monochrome light/dark palette with shared-element & directional `<ViewTransition>` navigation
- Auto-updating GitHub avatar & live contributions heatmap cover powered by `NEXT_PUBLIC_GITHUB_USERNAME`
- Zero-flash pre-hydration live timezone clock with animated analog dial
- Context-aware floating Agent dock (`Cmd+K`) with WebGPU orb, page context, and in-app navigation
- Tactile SoundCN feedback including table-of-contents click and scroll-detent knob ticks
- Built-in SEO & GEO endpoints (`/llms.txt`, `.md` content routes, `Accept: text/markdown`, JSON-LD, dynamic OG, RSS)

## Quick Start

```bash
git clone https://github.com/noobships/noobships.com.git
cd noobships.com
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Every variable is optional. On Vercel, **AI Gateway OIDC** and **`VERCEL_PROJECT_PRODUCTION_URL`** work out of the box with zero required setup. Set `NEXT_PUBLIC_GITHUB_USERNAME` (and your profile overrides) during Vercel deploy or in `.env.local` to swap the site identity cleanly.

| Variable | Purpose | Default / Vercel Behavior |
| --- | --- | --- |
| `AI_GATEWAY_API_KEY` | Auth for Vercel Eve chat locally | Automatic via Vercel OIDC in production |
| `EVE_MODEL` | Model routed through AI Gateway | `google/gemini-2.5-flash` |
| `NEXT_PUBLIC_GITHUB_USERNAME` | Drives avatar, live contributions cover, and GitHub link | `noobships` |
| `NEXT_PUBLIC_SITE_NAME` | Full display name & SEO metadata | `Muhammad Salman Farooq` |
| `NEXT_PUBLIC_SITE_HANDLE` | Header wordmark & default LinkedIn fallback | Follows `NEXT_PUBLIC_GITHUB_USERNAME` |
| `NEXT_PUBLIC_SITE_ROLE` | Role subtitle & metadata title | `Product Designer & Engineer` |
| `NEXT_PUBLIC_SITE_EMAIL` | Contact email & copy button | `creativecoder.crco@gmail.com` |
| `NEXT_PUBLIC_SITE_LOCATION` | Displayed city / region | `Karachi, Pakistan` |
| `NEXT_PUBLIC_SITE_TIMEZONE` | IANA timezone for the live clock | `Asia/Karachi` |
| `NEXT_PUBLIC_X_HANDLE` | X (Twitter) handle without or with `@` | `reacherXfounder` |
| `NEXT_PUBLIC_LINKEDIN_HANDLE` | LinkedIn `/in/<handle>` slug | Follows `NEXT_PUBLIC_GITHUB_USERNAME` |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin override | Auto-resolved via `VERCEL_PROJECT_PRODUCTION_URL` |

See [.env.example](./.env.example) for the full list including `NEXT_PUBLIC_SITE_TAGLINE`, `NEXT_PUBLIC_SITE_DESCRIPTION`, `NEXT_PUBLIC_SITE_TIMEZONE_LABEL`, and `NEXT_PUBLIC_REPO_URL`.

## Customize Content

Env vars swap your identity and GitHub integration without touching code. To replace projects, writing, experience, and the AI agent's knowledge base:

| What to change | File |
| --- | --- |
| Defaults & nav links | [`config/site.ts`](./config/site.ts) |
| Bio, experience, projects, stack, achievements | [`data/profile.ts`](./data/profile.ts) |
| Essays & writing posts | [`data/posts.ts`](./data/posts.ts) |
| Agent persona & system prompt | [`agent/instructions.md`](./agent/instructions.md) |
| Brand & project SVG marks | [`components/brand-icons.tsx`](./components/brand-icons.tsx) |

## Contributing

Contributions to components, accessibility, performance, docs, and tooling are welcome. See [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request.

## License

Licensed under the [MIT License](./LICENSE). Feel free to fork, remix, and deploy on your own domain. Just swap out my personal details, writing, and branding before publishing your site.
