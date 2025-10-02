"use client"

import type React from "react"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

interface SmoothTextRevealProps {
  children: React.ReactNode
  delay?: number
  className?: string
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div"
}

export function SmoothTextReveal({
  children,
  delay = 0,
  className = "",
  as: Component = "div",
}: SmoothTextRevealProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <Component ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{
          duration: 0.8,
          delay,
          ease: [0.25, 0.4, 0.25, 1],
        }}
        className={className}
      >
        {children}
      </motion.div>
    </Component>
  )
}
