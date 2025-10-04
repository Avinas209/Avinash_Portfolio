import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export function GlowingButton({
  children,
  onClick,
  variant = "default",
  size = "default",
  className = "",
  glowColor = "rgba(99, 102, 241, 0.5)",
  disabled = false
}) {
  return (
    <motion.div
      className="relative inline-block"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-lg opacity-0 blur-sm"
        style={{
          background: glowColor
        }}
        whileHover={{ opacity: 0.8 }}
        transition={{ duration: 0.3 }}
      />

      {/* Animated border */}
      <motion.div
        className="absolute inset-0 rounded-lg opacity-0"
        style={{
          background: `linear-gradient(45deg, ${glowColor}, transparent, ${glowColor})`,
          backgroundSize: "400% 400%"
        }}
        whileHover={{ opacity: 0.6 }}
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
        }}
        transition={{
          backgroundPosition: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          },
          opacity: { duration: 0.3 }
        }}
      />

      <Button
        variant={variant}
        size={size}
        onClick={onClick}
        disabled={disabled}
        className={`relative z-10 transition-all duration-300 ${className}`}
      >
        {children}
      </Button>
    </motion.div>
  )
}
