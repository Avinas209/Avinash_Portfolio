import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Github, ExternalLink } from "lucide-react"

export function ProjectCard({ project, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="h-full"
    >
      <Card className="h-full bg-card shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
        <div
          className={`h-64 flex items-center justify-center relative overflow-hidden ${project.gradient}`}
        >
          <div className="text-center text-white relative z-10">
            <div className="text-5xl mb-4 opacity-80">{project.icon}</div>
          </div>
          <motion.div
            className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"
            initial={false}
            whileHover={{ scale: 1.1 }}
          />
        </div>

        <CardContent className="p-8">
          <h3 className="text-2xl font-bold mb-4 text-primary">
            {project.title}
          </h3>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech, index) => (
              <Badge key={index} variant="secondary" className="px-3 py-1">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="flex space-x-4">
            {project.githubUrl && (
              <Button asChild variant="default" size="sm">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="w-4 h-4 mr-2" />
                  Code
                </a>
              </Button>
            )}
            {project.liveUrl && (
              <Button asChild variant="outline" size="sm">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Live Demo
                </a>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
