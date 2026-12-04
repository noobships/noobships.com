# Contributing

Thanks for helping improve **noobships.com**! Bugs, accessibility fixes, motion/audio refinements, registry improvements, and documentation updates are all welcome.

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS)
- [pnpm](https://pnpm.io/)
- [Git](https://git-scm.com/)

## Local Setup

```bash
git clone https://github.com/<your-username>/noobships.com.git
cd noobships.com
pnpm install
cp .env.example .env.local
pnpm dev
```

Note: `.env.local` is gitignored. Never commit API keys or personal secrets. If you want to test Agent chat locally, add your `AI_GATEWAY_API_KEY` inside `.env.local`.

## Checks Before Opening a PR

Run all checks locally before pushing:

```bash
pnpm typecheck
pnpm lint
pnpm build
```

`pnpm build` runs `pnpm registry:build` (`shadcn build`) followed by `next build` to verify static generation and route typing.

## Guidelines

- **Keep it monochrome:** UI primitives and components should rely on Tailwind CSS v4 tokens (`--background`, `--foreground`, `--line`, `--muted-foreground`) so both light and dark modes stay crisp.
- **Keep components reusable:** Avoid hardcoding personal handles or copy inside shared UI primitives (`components/`). Read shared identity values from `config/site.ts` or component props.
- **Avoid uppercase UI labels:** Preserve natural sentence case across headings, badges, buttons, and metadata.
- **Follow existing tooling:** Prefer shadcn/ui + Base UI primitives and check `node_modules/next/dist/docs/` if updating Next.js 16 App Router APIs.
- **Focused PRs:** Keep each pull request scoped to one clear change and include a short note (plus a screenshot or screen recording for visual updates) in your PR description.
