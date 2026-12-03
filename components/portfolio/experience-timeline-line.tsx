"use client"

import * as React from "react"
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react"

function ExperienceTimelineLine() {
  const ref = React.useRef<HTMLSpanElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 68%", "end 58%"],
  })

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute top-3 -bottom-8 start-[15.5px] w-px bg-line"
    >
      <motion.span
        style={{ scaleY: prefersReducedMotion ? 1 : scaleY }}
        className="block size-full origin-top bg-foreground"
      />
    </span>
  )
}

export { ExperienceTimelineLine }
