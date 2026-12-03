"use client"

export function InlineScript({ html }: { html: string }) {
  return (
    <script
      // React 19 warns in development when rendering executable <script> tags
      // during client renders. Emitting type="text/javascript" on the server
      // lets the browser execute it synchronously before first paint, while
      // switching to type="text/plain" on the client avoids warnings and
      // prevents re-execution on re-renders.
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
