import { motion } from "framer-motion"
import { Database, Globe, Zap } from "lucide-react"
import {
  SiReact,
  SiJavascript,
  SiNodedotjs,
  SiMongodb,
  SiTailwindcss
} from "react-icons/si"

export function FloatingIcons() {
  const icons = [
    {
      icon: <SiReact />,
      color: "text-blue-500",
      size: 40,
      position: { x: 10, y: 20 },
      duration: 8,
      delay: 0
    },
    {
      icon: <SiJavascript />,
      color: "text-yellow-500",
      size: 35,
      position: { x: 85, y: 15 },
      duration: 10,
      delay: 1
    },
    {
      icon: <SiNodedotjs />,
      color: "text-green-500",
      size: 45,
      position: { x: 15, y: 70 },
      duration: 12,
      delay: 2
    },
    {
      icon: <SiMongodb />,
      color: "text-green-600",
      size: 38,
      position: { x: 80, y: 75 },
      duration: 9,
      delay: 3
    },
    {
      icon: <Database />,
      color: "text-purple-500",
      size: 32,
      position: { x: 50, y: 10 },
      duration: 11,
      delay: 4
    },
    {
      icon: <Globe />,
      color: "text-cyan-500",
      size: 36,
      position: { x: 5, y: 45 },
      duration: 7,
      delay: 5
    },
    {
      icon: <SiTailwindcss />,
      color: "text-teal-500",
      size: 42,
      position: { x: 90, y: 45 },
      duration: 13,
      delay: 6
    },
    {
      icon: <Zap />,
      color: "text-yellow-400",
      size: 30,
      position: { x: 25, y: 90 },
      duration: 6,
      delay: 7
    }
  ]

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {icons.map((item, index) => (
        <motion.div
          key={index}
          className={`absolute ${item.color} opacity-40 dark:opacity-30`}
          style={{
            left: `${item.position.x}%`,
            top: `${item.position.y}%`,
            fontSize: `${item.size}px`
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, 10, -10, 0],
            rotate: [0, 5, -5, 0],
            scale: [1, 1.1, 0.9, 1]
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {item.icon}
        </motion.div>
      ))}
    </div>
  )
}
