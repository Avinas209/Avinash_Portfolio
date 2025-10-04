import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export function ParticleSystem({ count = 50, className = "" }) {
  const [particles, setParticles] = useState([])

  useEffect(() => {
    const colors = [
      "rgb(99, 102, 241)", // Primary
      "rgb(6, 182, 212)", // Secondary
      "rgb(16, 185, 129)", // Accent
      "rgb(147, 51, 234)" // Purple
    ]

    const newParticles = []
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)]
      })
    }
    setParticles(newParticles)
  }, [count])

  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      {particles.map(particle => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            opacity: particle.opacity
          }}
          initial={{
            x: particle.x,
            y: particle.y
          }}
          animate={{
            x: [
              particle.x,
              particle.x + particle.vx * 200,
              particle.x + particle.vx * 400,
              particle.x
            ],
            y: [
              particle.y,
              particle.y + particle.vy * 200,
              particle.y + particle.vy * 400,
              particle.y
            ],
            opacity: [
              particle.opacity,
              particle.opacity * 0.3,
              particle.opacity
            ]
          }}
          transition={{
            duration: 15 + Math.random() * 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  )
}
