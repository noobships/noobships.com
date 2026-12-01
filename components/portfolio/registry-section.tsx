import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { getRegistryItems } from "@/lib/registry"
import { Panel, PanelHeader, PanelTitle } from "@/components/rail-shell"

function RegistrySection() {
  const items = getRegistryItems()
  if (items.length === 0) return null

  return (
    <Panel id="registry">
      <PanelHeader>
        <PanelTitle>Registry</PanelTitle>
        <Link
          href="/registry"
          className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <span>Open playground</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </PanelHeader>

      <div className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        {items.map((item, idx) => (
          <Link
            key={item.name}
            href="/registry"
            className={
              idx >= 2
                ? "group block border-line px-4 py-4 transition-colors hover:bg-surface/70 sm:border-t sm:px-6"
                : "group block px-4 py-4 transition-colors hover:bg-surface/70 sm:px-6"
            }
          >
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-[15px] font-semibold tracking-tight text-foreground group-hover:underline group-hover:decoration-foreground/40 group-hover:underline-offset-4">
                {item.title}
              </h3>
              <span className="font-mono text-[11px] text-muted-foreground">
                /r/{item.name}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">
              {item.description}
            </p>
          </Link>
        ))}
      </div>
    </Panel>
  )
}

export { RegistrySection }
