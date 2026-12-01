import { markdownResponse } from "@/lib/llms"
import { getRegistryItems } from "@/lib/registry"
import { absoluteUrl } from "@/lib/site-url"

export const dynamic = "force-static"

export function GET() {
  const items = getRegistryItems()
  const lines = items
    .map(
      (item) =>
        `## ${item.title} (\`${item.name}\`)\n\n${item.description}\n\n- Install: \`pnpm dlx shadcn@latest add ${absoluteUrl(`/r/${item.name}.json`)}\`\n- JSON: ${absoluteUrl(`/r/${item.name}.json`)}`
    )
    .join("\n\n")

  return markdownResponse(
    `# Component Registry — noobships\n\nInstallable shadcn Base UI and UI SDK primitives.\n\nIndex: ${absoluteUrl("/r/registry.json")}\n\n${lines}\n`
  )
}
