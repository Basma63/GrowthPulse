"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView, useMotionValue, useSpring } from "framer-motion"

interface AnimatedCounterProps {
  value: string
  duration?: number
}

export function AnimatedCounter({ value, duration = 2 }: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [displayValue, setDisplayValue] = useState(value)

  // Extract number and suffix (like k, +, %)
  const match = value.match(/^(\d+)(.*)$/)
  const numericValue = match ? Number.parseInt(match[1]) : 0
  const suffix = match ? match[2] : ""

  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 100,
  })

  useEffect(() => {
    if (isInView) {
      motionValue.set(numericValue)
    }
  }, [isInView, motionValue, numericValue])

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      setDisplayValue(Math.floor(latest) + suffix)
    })
    return unsubscribe
  }, [springValue, suffix])

  const digits = displayValue.match(/\d/g) || []
  const nonDigits = displayValue.replace(/\d/g, "")

  return (
    <div ref={ref} className="inline-flex items-baseline">
      {digits.map((digit, index) => {
        const isFirstDigit = index === 0
        const isSecondDigit = index === 1

        return (
          <motion.span
            key={index}
            initial={{ y: isFirstDigit ? -20 : isSecondDigit ? 20 : 0, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{
              duration: 0.8,
              delay: index * 0.1,
              ease: "easeOut",
            }}
          >
            {digit}
          </motion.span>
        )
      })}
      <motion.span
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        {nonDigits}
      </motion.span>
    </div>
  )
}
