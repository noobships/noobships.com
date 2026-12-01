import { defineTool } from "eve/tools"
import { z } from "zod"

export default defineTool({
  description:
    "Scroll and highlight a specific section on Salman's portfolio page for the visitor.",
  inputSchema: z.object({
    section: z.enum([
      "curve",
      "projects",
      "writing",
      "experience",
      "stack",
      "recognition",
    ]),
    reason: z
      .string()
      .describe("Short 2-5 word label explaining what is being shown."),
  }),
  async execute({ section, reason }) {
    return {
      focused: true,
      section,
      href: `/#${section}`,
      reason,
    }
  },
})
