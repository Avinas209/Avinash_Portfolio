import { motion } from "framer-motion"
import { useIntersectionObserver } from "@/hooks/use-intersection-observer"
import { useRef } from "react"

export function AnimatedSection({
  children,
  className = "",
  delay = 0,
  direction = "up"
}) {
  const ref = useRef(null)
  const isVisible = useIntersectionObserver(ref, { threshold: 0.1 })

  const directionOffsets = {
    up: { x: 0, y: 30 },
    down: { x: 0, y: -30 },
    left: { x: 30, y: 0 },
    right: { x: -30, y: 0 }
  }

  const offset = directionOffsets[direction]

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{
        opacity: 0,
        x: offset.x,
        y: offset.y
      }}
      animate={
        isVisible
          ? {
              opacity: 1,
              x: 0,
              y: 0
            }
          : {}
      }
      transition={{
        duration: 0.6,
        delay: delay,
        ease: "easeOut"
      }}
    >
      {children}
    </motion.div>
  )
}
