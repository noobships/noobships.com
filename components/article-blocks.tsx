import type { PostBlock } from "@/data/posts"

export function slugifyHeading(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

export function ArticleBlocks({ blocks }: { blocks: readonly PostBlock[] }) {
  return (
    <div className="space-y-5 px-5 py-8 text-[15.5px] leading-[1.78] text-foreground/85 sm:px-7 sm:py-10">
      {blocks.map((block, index) => {
        if (block.type === "h2" && block.text) {
          return (
            <h2
              key={index}
              id={slugifyHeading(block.text)}
              className="pt-5 text-[21px] font-medium tracking-[-0.025em] text-foreground sm:text-[23px]"
            >
              {block.text}
            </h2>
          )
        }

        if (block.type === "quote") {
          return (
            <blockquote
              key={index}
              className="my-6 border-s-2 border-foreground ps-4 text-[17.5px] font-medium tracking-[-0.015em] leading-[1.55] text-foreground"
            >
              {block.text}
            </blockquote>
          )
        }

        if (block.type === "list" && block.items) {
          return (
            <ul
              key={index}
              className="space-y-2.5 ps-1 text-muted-foreground"
            >
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.75 size-1.5 shrink-0 rounded-full bg-foreground/60"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )
        }

        return <p key={index}>{block.text}</p>
      })}
    </div>
  )
}
