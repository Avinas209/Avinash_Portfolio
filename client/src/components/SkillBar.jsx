import { motion } from "framer-motion"
import { useIntersectionObserver } from "@/hooks/use-intersection-observer"
import { useRef } from "react"

export function SkillBar({ name, percentage, icon, color, delay = 0 }) {
  const ref = useRef(null)
  const isVisible = useIntersectionObserver(ref, { threshold: 0.3 })

  return (
    <motion.div
      ref={ref}
      className="bg-card p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 relative overflow-hidden group"
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      whileHover={{ scale: 1.02 }}
    >
      {/* Animated background glow */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${
            color.includes("blue")
              ? "#3B82F6"
              : color.includes("yellow")
              ? "#EAB308"
              : color.includes("green")
              ? "#10B981"
              : color.includes("gray")
              ? "#6B7280"
              : color.includes("orange")
              ? "#F97316"
              : "#8B5CF6"
          } 0%, transparent 70%)`
        }}
      />

      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className="flex items-center space-x-4">
          <motion.div
            className="text-3xl"
            whileHover={{ scale: 1.2, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {icon}
          </motion.div>
          <span className="text-xl font-semibold text-foreground">{name}</span>
        </div>
        <motion.span
          className="text-primary font-bold text-lg"
          initial={{ scale: 0 }}
          animate={isVisible ? { scale: 1 } : { scale: 0 }}
          transition={{
            duration: 0.5,
            delay: delay + 0.8,
            type: "spring",
            stiffness: 200
          }}
        >
          {percentage}%
        </motion.span>
      </div>

      <div className="w-full bg-muted rounded-full h-3 relative overflow-hidden">
        <motion.div
          className={`h-3 rounded-full ${color} relative`}
          initial={{ width: 0 }}
          animate={isVisible ? { width: `${percentage}%` } : { width: 0 }}
          transition={{ duration: 1.5, delay: delay + 0.3, ease: "easeOut" }}
        >
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{
              x: ["-100%", "100%"]
            }}
            transition={{
              duration: 2,
              delay: delay + 1.8,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      </div>

      {/* Floating particles on hover */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-60"
            style={{
              left: `${20 + i * 25}%`,
              top: `${30 + i * 15}%`
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0, 0.6, 0]
            }}
            transition={{
              duration: 2,
              delay: i * 0.3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    </motion.div>
  )
}
