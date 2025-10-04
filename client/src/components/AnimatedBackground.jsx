import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export function AnimatedBackground() {
  const [elements, setElements] = useState([])

  useEffect(() => {
    const generateElements = () => {
      const newElements = []
      const colors = [
        "rgba(99, 102, 241, 0.1)", // Primary blue
        "rgba(6, 182, 212, 0.1)", // Secondary cyan
        "rgba(16, 185, 129, 0.1)", // Accent green
        "rgba(147, 51, 234, 0.1)", // Purple
        "rgba(239, 68, 68, 0.1)" // Red
      ]

      for (let i = 0; i < 15; i++) {
        newElements.push({
          id: i,
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          size: Math.random() * 100 + 50,
          color: colors[Math.floor(Math.random() * colors.length)],
          duration: Math.random() * 20 + 10
        })
      }
      setElements(newElements)
    }

    generateElements()
    window.addEventListener("resize", generateElements)
    return () => window.removeEventListener("resize", generateElements)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map(element => (
        <motion.div
          key={element.id}
          className="absolute rounded-full"
          style={{
            width: element.size,
            height: element.size,
            background: `radial-gradient(circle, ${element.color} 0%, transparent 70%)`
          }}
          initial={{
            x: element.x,
            y: element.y
          }}
          animate={{
            x: [element.x, element.x + 100, element.x - 100, element.x],
            y: [element.y, element.y - 100, element.y + 100, element.y],
            scale: [1, 1.2, 0.8, 1],
            opacity: [0.3, 0.6, 0.2, 0.3]
          }}
          transition={{
            duration: element.duration,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(99, 102, 241, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(99, 102, 241, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px"
          }}
        />
      </div>
    </div>
  )
}
