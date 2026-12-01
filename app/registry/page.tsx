import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { getRegistryItems } from "@/lib/registry"
import { getSiteUrl } from "@/lib/site-url"
import {
  Panel,
  PanelHeader,
  PanelTitle,
  RailContainer,
} from "@/components/rail-shell"
import { RegistryPlayground } from "@/components/registry/registry-playground"

export const metadata: Metadata = {
  title: "Registry",
  description:
    "Installable shadcn Base UI and UI SDK components built for monochrome speed, audio craft, and AI interfaces.",
  alternates: {
    canonical: "/registry",
  },
}

export default function RegistryPage() {
  const items = getRegistryItems()
  const siteOrigin = getSiteUrl()

  return (
    <RailContainer>
      <div className="screen-line-bottom flex items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          <span>Home</span>
        </Link>
        <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
          <a
            href="/r/registry.json"
            className="link-underline text-foreground"
          >
            registry.json
          </a>
          <a href="/registry.md" className="link-underline text-foreground">
            .md
          </a>
        </div>
      </div>

      <Panel>
        <PanelHeader>
          <PanelTitle>Component Registry</PanelTitle>
        </PanelHeader>

        <RegistryPlayground items={items} siteOrigin={siteOrigin} />
      </Panel>
    </RailContainer>
  )
}
