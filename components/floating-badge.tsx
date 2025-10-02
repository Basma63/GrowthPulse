"use client"

import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface FloatingBadgeProps {
  image: string
  label: string
  color: "lime" | "yellow" | "cyan" | "orange" | "white" | "purple"
  className?: string
  size?: "sm" | "md"
  delay?: number
}

export function FloatingBadge({ image, label, color, className, size = "md", delay = 0 }: FloatingBadgeProps) {
  const colorClasses = {
    lime: "bg-[#7ED957] text-gray-900",
    yellow: "bg-[#F5C563] text-gray-900",
    cyan: "bg-[#5BC5D4] text-white",
    orange: "bg-[#FF8A5B] text-white",
    white: "bg-white text-gray-900",
    purple: "bg-[#A78BFA] text-white",
  }

  const sizeClasses = {
    sm: "w-12 h-12",
    md: "w-28 h-28",
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay,
        ease: "easeOut",
      }}
      className={cn("relative", className)}
    >
      <motion.div
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 6,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: delay * 0.5,
        }}
        className={cn("rounded-full overflow-hidden border-4 border-white shadow-xl", sizeClasses[size])}
      >
        <img src={image || "/placeholder.svg"} alt={label} className="w-full h-full object-cover" />
      </motion.div>
      {label && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: delay + 0.3 }}
          className={cn(
            "absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap shadow-lg",
            colorClasses[color],
          )}
        >
          {label}
        </motion.div>
      )}
    </motion.div>
  )
}
