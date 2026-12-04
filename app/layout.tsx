import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { cn } from "cn"

import { SITE_CONFIG } from "@/config/site"
import { absoluteUrl, getSiteUrl } from "@/lib/site-url"
import { EveAgentDock } from "@/components/agent/eve-agent-dock"
import { JsonLd } from "@/components/json-ld"
import { Providers } from "@/components/providers"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

import "./globals.css"

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${SITE_CONFIG.name} · ${SITE_CONFIG.role}`,
    template: `%s · ${SITE_CONFIG.handle}`,
  },
  description: SITE_CONFIG.description,
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.githubUrl }],
  creator: SITE_CONFIG.name,
  keywords: [
    SITE_CONFIG.name,
    SITE_CONFIG.handle,
    "Design Engineer",
    "Product Designer and Engineer",
    "ReacherX",
    "shadcn-echarts",
    "Convex Open Source Program",
    "Microsoft Certified Azure AI Engineer",
  ],
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/writing/rss.xml",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_CONFIG.handle,
    title: `${SITE_CONFIG.name} · ${SITE_CONFIG.role}`,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    site: SITE_CONFIG.xHandle,
    creator: SITE_CONFIG.xHandle,
    title: `${SITE_CONFIG.name} · ${SITE_CONFIG.role}`,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
}

function getGlobalJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${absoluteUrl("/")}#website`,
        url: absoluteUrl("/"),
        name: SITE_CONFIG.handle,
        description: SITE_CONFIG.description,
        publisher: { "@id": `${absoluteUrl("/")}#person` },
      },
      {
        "@type": "Person",
        "@id": `${absoluteUrl("/")}#person`,
        name: SITE_CONFIG.name,
        alternateName: SITE_CONFIG.handle,
        jobTitle: SITE_CONFIG.role,
        description: SITE_CONFIG.description,
        url: absoluteUrl("/"),
        image: SITE_CONFIG.githubAvatarUrl,
        email: `mailto:${SITE_CONFIG.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: SITE_CONFIG.location,
          ...(SITE_CONFIG.location === "Karachi, Pakistan"
            ? { addressCountry: "PK" }
            : {}),
        },
        sameAs: [
          SITE_CONFIG.xUrl,
          SITE_CONFIG.githubUrl,
          SITE_CONFIG.linkedinUrl,
          "https://reacherx.com",
          "https://github.com/devs-tool/shadcn-echarts",
        ],
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          name: "Microsoft Certified: Azure AI Engineer Associate",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Dawood University of Engineering and Technology",
        },
      },
    ],
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={cn(fontSans.variable, fontMono.variable)}
    >
      <body className="flex min-h-svh flex-col">
        <JsonLd data={getGlobalJsonLd()} />
        <Providers>
          <SiteHeader />
          <main className="flex flex-1 flex-col">{children}</main>
          <SiteFooter />
          <EveAgentDock />
        </Providers>
      </body>
    </html>
  )
}
