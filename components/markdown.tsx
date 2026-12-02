"use client"

import * as React from "react"
import { cn } from "cn"
import {
  Streamdown,
  useIsCodeFenceIncomplete,
  type ExtraProps,
} from "streamdown"

import { useHighlightedCode } from "@/hooks/use-highlighted-code"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block"

function MarkdownCodeBlock({
  code,
  language,
}: {
  code: string
  language: string
}) {
  const incomplete = useIsCodeFenceIncomplete()
  const lines = useHighlightedCode(code, language)

  return (
    <CodeBlock size="sm" className="my-2">
      <CodeBlockHeader>
        <CodeBlockTitle>{language || "text"}</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={code} disabled={incomplete} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent>
        {lines.map((line, index) => (
          <CodeBlockLine key={index}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  )
}

function MarkdownCode({
  className,
  children,
  ...props
}: React.ComponentProps<"code"> & ExtraProps) {
  if (!("data-block" in props)) {
    return (
      <code
        className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[0.875em] text-foreground"
        {...props}
      >
        {children}
      </code>
    )
  }

  return (
    <MarkdownCodeBlock
      code={typeof children === "string" ? children : ""}
      language={/language-(\S+)/.exec(className ?? "")?.[1] ?? ""}
    />
  )
}

function MarkdownLink({
  href,
  children,
  ...props
}: React.ComponentProps<"a"> & ExtraProps) {
  const isExternal = typeof href === "string" && /^https?:\/\//.test(href)
  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="link-underline font-medium text-foreground"
      {...props}
    >
      {children}
    </a>
  )
}

const markdownComponents = {
  code: MarkdownCode,
  a: MarkdownLink,
}

function Markdown({
  children,
  isStreaming = false,
  className,
}: {
  children: string
  isStreaming?: boolean
  className?: string
}) {
  return (
    <Streamdown
      components={markdownComponents}
      isAnimating={isStreaming}
      className={cn(
        "min-w-0 text-[14px] leading-[1.68] text-foreground/90 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_h1]:mt-4 [&_h1]:mb-2 [&_h1]:text-[15.5px] [&_h1]:font-medium [&_h1]:text-foreground [&_h2]:mt-4 [&_h2]:mb-2 [&_h2]:text-[15px] [&_h2]:font-medium [&_h2]:text-foreground [&_h3]:mt-3 [&_h3]:mb-1.5 [&_h3]:text-[14.5px] [&_h3]:font-medium [&_h3]:text-foreground [&_li]:my-1 [&_ol]:my-2.5 [&_ol]:list-decimal [&_ol]:ps-5 [&_p]:my-2.5 [&_strong]:font-medium [&_strong]:text-foreground [&_ul]:my-2.5 [&_ul]:list-disc [&_ul]:ps-5",
        className
      )}
    >
      {children}
    </Streamdown>
  )
}

export { Markdown }
