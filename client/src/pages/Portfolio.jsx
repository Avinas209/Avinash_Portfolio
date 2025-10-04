import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { useTheme } from "@/components/ThemeProvider"
import { AnimatedSection } from "@/components/AnimatedSection"
import { SkillBar } from "@/components/SkillBar"
import { ProjectCard } from "@/components/ProjectCard"
import { ContactForm } from "@/components/ContactForm"
import { AnimatedBackground } from "@/components/AnimatedBackground"
import { ParticleSystem } from "@/components/ParticleSystem"
import { InteractiveCard } from "@/components/InteractiveCard"
import { FloatingIcons } from "@/components/FloatingIcons"
import { GlowingButton } from "@/components/GlowingButton"
import { LoadingScreen } from "@/components/LoadingScreen"
import { useTypingEffect } from "@/hooks/use-typing-effect"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Menu,
  Moon,
  Sun,
  User,
  Code,
  Download,
  ChevronDown,
  Mail,
  Github,
  Linkedin,
  Twitter,
  ShoppingCart,
  Stethoscope,
  X,
  Sparkles,
  Zap,
  Star
} from "lucide-react"
import {
  SiReact,
  SiJavascript,
  SiNodedotjs,
  SiMongodb,
  SiGit,
  SiTailwindcss
} from "react-icons/si"
import profileImage from "@/assets/profile_img.jpg"

export default function Portfolio() {
  const { theme, toggleTheme } = useTheme()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [isLoading, setIsLoading] = useState(true)

  const phrases = [
    "Full-Stack Web Developer",
    "MERN Stack Enthusiast",
    "Problem Solver",
    "Tech Innovator"
  ]

  const typingText = useTypingEffect(phrases, 100, 2000)

  // Navigation scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "projects", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = sectionId => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setMobileMenuOpen(false)
    }
  }

  const skills = [
    {
      name: "React",
      percentage: 90,
      icon: <SiReact className="text-blue-500" />,
      color: "bg-gradient-to-r from-blue-500 to-blue-600"
    },
    {
      name: "JavaScript",
      percentage: 90,
      icon: <SiJavascript className="text-yellow-500" />,
      color: "bg-gradient-to-r from-yellow-500 to-yellow-600"
    },
    {
      name: "Node.js",
      percentage: 85,
      icon: <SiNodedotjs className="text-green-500" />,
      color: "bg-gradient-to-r from-green-500 to-green-600"
    },
    {
      name: "Express",
      percentage: 85,
      icon: <Code className="text-gray-600" />,
      color: "bg-gradient-to-r from-gray-600 to-gray-700"
    },
    {
      name: "MongoDB",
      percentage: 80,
      icon: <SiMongodb className="text-green-600" />,
      color: "bg-gradient-to-r from-green-600 to-green-700"
    },
    {
      name: "Git/GitHub",
      percentage: 80,
      icon: <SiGit className="text-orange-500" />,
      color: "bg-gradient-to-r from-orange-500 to-orange-600"
    }
  ]

  const projects = [
    {
      title: "GreenKart",
      description:
        "A comprehensive MERN stack e-commerce platform featuring user authentication, product management, shopping cart functionality, and secure payment integration.",
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      githubUrl: "https://github.com/Avinas209/Greencart",
      liveUrl: "https://greencart-frontend-six.vercel.app",
      icon: <ShoppingCart />,
      gradient: "bg-gradient-to-br from-green-400 via-green-500 to-green-600"
    },
    {
      title: "Prescripto",
      description:
        "An online appointment booking application with JWT authentication, MongoDB integration, and Razorpay payment gateway for seamless healthcare services.",
      technologies: ["React", "Node.js", "MongoDB", "JWT", "Razorpay"],
      githubUrl: "https://github.com/Avinas209/Prescripto",
      liveUrl: "https://prescripto-frontend-sage.vercel.app",
      icon: <Stethoscope />,
      gradient: "bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600"
    }
  ]

  const navItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" }
  ]

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground />

      {/* Navigation */}
      <motion.nav
        className="fixed top-0 w-full z-50 glass-effect"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div
              className="flex-shrink-0"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <span className="text-xl font-bold text-primary">Avinash</span>
            </motion.div>

            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {navItems.map(item => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:text-primary ${
                      activeSection === item.id
                        ? "text-primary font-semibold"
                        : ""
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleTheme}
                className="rounded-lg hover:bg-muted transition-colors duration-200"
              >
                {theme === "dark" ? (
                  <Sun className="h-5 w-5 text-yellow-400" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            className="md:hidden bg-card border-t border-border"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-3 py-2 rounded-lg text-base font-medium hover:text-primary transition-colors duration-200"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10"></div>
        <ParticleSystem count={30} className="opacity-40" />
        <FloatingIcons />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Profile Picture Placeholder */}
            <motion.div
              className="w-32 h-32 mx-auto mb-8 rounded-full morphing-gradient p-1 pulse-glow"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="w-full h-full rounded-full bg-muted flex items-center justify-center relative overflow-hidden">
                <img
                  src={profileImage}
                  alt="Avinash Kumar"
                  className="h-28 w-28 rounded-full object-cover z-10"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full animate-pulse"></div>
              </div>
            </motion.div>

            <motion.h1
              className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <span className="gradient-text">Avinash</span>{" "}
              <span className="text-foreground">Kumar</span>
            </motion.h1>

            <motion.div
              className="text-xl sm:text-2xl lg:text-3xl font-medium mb-6 h-16 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <span className="text-muted-foreground typing-cursor">
                {typingText}
              </span>
            </motion.div>

            <motion.p
              className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              I build scalable and performant web applications using modern
              technologies, transforming ideas into digital experiences that
              make a difference.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <GlowingButton
                size="lg"
                onClick={() => scrollToSection("projects")}
                className="group px-8 py-4 text-lg font-semibold"
                glowColor="rgba(99, 102, 241, 0.5)"
              >
                <Code className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform duration-200" />
                View My Projects
              </GlowingButton>
              <GlowingButton
                variant="outline"
                size="lg"
                className="group px-8 py-4 text-lg font-semibold border-2"
                glowColor="rgba(6, 182, 212, 0.5)"
              >
                <Download className="w-5 h-5 mr-3 group-hover:bounce transition-transform duration-200" />
                Download Resume
              </GlowingButton>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="w-8 h-8 text-primary" />
        </motion.div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-20 bg-card relative">
        <div className="absolute inset-0 opacity-30">
          <ParticleSystem count={20} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 gradient-text">
              About Me
            </h2>
            <div className="w-24 h-1 morphing-gradient mx-auto rounded-full"></div>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection delay={0.2} direction="left" className="space-y-6">
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p className="text-muted-foreground leading-relaxed">
                  I'm a passionate{" "}
                  <strong className="text-primary">Full-Stack Developer</strong>{" "}
                  transitioning into the tech industry with a strong foundation
                  in the MERN stack. My journey began with a curiosity about how
                  digital products are built, and it has evolved into a deep
                  passion for solving real-world problems through code.
                </p>

                <p className="text-muted-foreground leading-relaxed">
                  What drives me is the ability to transform ideas into
                  functional, scalable applications that make a difference in
                  people's lives. I believe in writing clean, maintainable code
                  and staying updated with the latest technologies and best
                  practices.
                </p>

                <p className="text-muted-foreground leading-relaxed">
                  My goal is to join a forward-thinking product or service-based
                  tech company where I can contribute to meaningful projects
                  while continuously learning and growing as a developer.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 mt-8">
                <Badge
                  variant="secondary"
                  className="px-4 py-2 text-sm font-medium"
                >
                  Problem Solver
                </Badge>
                <Badge
                  variant="secondary"
                  className="px-4 py-2 text-sm font-medium"
                >
                  Team Player
                </Badge>
                <Badge
                  variant="secondary"
                  className="px-4 py-2 text-sm font-medium"
                >
                  Continuous Learner
                </Badge>
                <Badge
                  variant="secondary"
                  className="px-4 py-2 text-sm font-medium"
                >
                  Innovation Focused
                </Badge>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.4} direction="right" className="relative">
              <InteractiveCard
                className="w-full h-96 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 rounded-2xl flex items-center justify-center"
                glowColor="rgba(99, 102, 241, 0.3)"
              >
                <div className="text-center">
                  <motion.div
                    className="inline-block float-animation"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <Code className="w-24 h-24 text-primary mb-4" />
                  </motion.div>
                  <p className="text-lg font-medium text-muted-foreground">
                    Crafting Digital Experiences
                  </p>
                  <div className="flex justify-center space-x-2 mt-4">
                    <Sparkles className="w-6 h-6 text-yellow-400 animate-pulse" />
                    <Star
                      className="w-6 h-6 text-blue-400 animate-pulse"
                      style={{ animationDelay: "0.5s" }}
                    />
                    <Zap
                      className="w-6 h-6 text-green-400 animate-pulse"
                      style={{ animationDelay: "1s" }}
                    />
                  </div>
                </div>
              </InteractiveCard>

              {/* Floating Stats */}
              <InteractiveCard
                className="absolute -bottom-6 -left-6 bg-background rounded-2xl p-6 shadow-lg pulse-glow"
                glowColor="rgba(16, 185, 129, 0.3)"
              >
                <div className="text-center">
                  <div className="text-2xl font-bold gradient-text">50+</div>
                  <div className="text-sm text-muted-foreground">
                    Hours of Code
                  </div>
                </div>
              </InteractiveCard>

              <InteractiveCard
                className="absolute -top-6 -right-6 bg-background rounded-2xl p-6 shadow-lg pulse-glow"
                glowColor="rgba(6, 182, 212, 0.3)"
              >
                <div className="text-center">
                  <div className="text-2xl font-bold gradient-text">10+</div>
                  <div className="text-sm text-muted-foreground">
                    Projects Built
                  </div>
                </div>
              </InteractiveCard>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="py-20 bg-background relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-20">
          <ParticleSystem count={25} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 gradient-text">
              Technical Skills
            </h2>
            <div className="w-24 h-1 morphing-gradient mx-auto rounded-full"></div>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              Proficient in modern web technologies with a focus on the MERN
              stack ecosystem
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {skills.map((skill, index) => (
              <InteractiveCard
                key={skill.name}
                glowColor="rgba(99, 102, 241, 0.2)"
              >
                <SkillBar
                  name={skill.name}
                  percentage={skill.percentage}
                  icon={skill.icon}
                  color={skill.color}
                  delay={index * 0.1}
                />
              </InteractiveCard>
            ))}
          </div>

          {/* Additional Skills */}
          <AnimatedSection className="text-center">
            <h3 className="text-2xl font-bold mb-8">Additional Technologies</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                {
                  name: "Tailwind CSS",
                  icon: <SiTailwindcss className="text-cyan-500 mr-2" />
                },
                {
                  name: "RESTful APIs",
                  icon: <Code className="text-gray-600 mr-2" />
                },
                {
                  name: "Responsive Design",
                  icon: <User className="text-green-500 mr-2" />
                },
                {
                  name: "JWT Authentication",
                  icon: <Mail className="text-red-500 mr-2" />
                }
              ].map((tech, index) => (
                <motion.div
                  key={tech.name}
                  className="px-6 py-3 bg-card rounded-2xl shadow-lg"
                  whileHover={{ scale: 1.05, y: -5 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center">
                    {tech.icon}
                    <span className="font-medium">{tech.name}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-card relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <ParticleSystem count={15} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 gradient-text">
              Featured Projects
            </h2>
            <div className="w-24 h-1 morphing-gradient mx-auto rounded-full"></div>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              A showcase of my recent work and technical capabilities in
              full-stack development
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                delay={index * 0.2}
              />
            ))}
          </div>

          {/* Call to Action */}
          <AnimatedSection className="text-center">
            <GlowingButton
              size="lg"
              className="px-8 py-4 text-lg font-semibold bg-gradient-to-r from-primary to-secondary"
              glowColor="rgba(99, 102, 241, 0.5)"
            >
              <Github className="w-5 h-5 mr-3" />
              View All Projects on GitHub
            </GlowingButton>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 bg-background relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-20">
          <ParticleSystem count={30} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 gradient-text">
              Let's Connect
            </h2>
            <div className="w-24 h-1 morphing-gradient mx-auto rounded-full"></div>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              Ready to discuss opportunities or collaborate on exciting
              projects? I'd love to hear from you!
            </p>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Contact Form */}
            <AnimatedSection delay={0.2}>
              <InteractiveCard glowColor="rgba(99, 102, 241, 0.3)">
                <ContactForm />
              </InteractiveCard>
            </AnimatedSection>

            {/* Contact Information */}
            <div className="space-y-8">
              <AnimatedSection delay={0.4}>
                <InteractiveCard
                  className="shadow-lg"
                  glowColor="rgba(6, 182, 212, 0.3)"
                >
                  <Card>
                    <CardContent className="p-8">
                      <h3 className="text-2xl font-bold mb-6 gradient-text">
                        Get In Touch
                      </h3>
                      <div className="space-y-6">
                        {[
                          {
                            icon: <Mail className="text-primary" />,
                            label: "Email",
                            value: "avinash@example.com"
                          },
                          {
                            icon: <Linkedin className="text-secondary" />,
                            label: "LinkedIn",
                            value: "linkedin.com/in/avinashkumar"
                          },
                          {
                            icon: <Github className="text-muted-foreground" />,
                            label: "GitHub",
                            value: "github.com/avinashkumar"
                          }
                        ].map((contact, index) => (
                          <motion.div
                            key={contact.label}
                            className="flex items-center space-x-4"
                            whileHover={{ x: 10 }}
                            transition={{ type: "spring", stiffness: 300 }}
                          >
                            <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                              {contact.icon}
                            </div>
                            <div>
                              <p className="font-semibold text-foreground">
                                {contact.label}
                              </p>
                              <p className="text-muted-foreground">
                                {contact.value}
                              </p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </InteractiveCard>
              </AnimatedSection>

              <AnimatedSection delay={0.6}>
                <InteractiveCard
                  className="shadow-lg"
                  glowColor="rgba(16, 185, 129, 0.3)"
                >
                  <Card>
                    <CardContent className="p-8">
                      <h3 className="text-xl font-bold mb-6 text-center gradient-text">
                        Follow Me
                      </h3>
                      <div className="flex justify-center space-x-6">
                        {[
                          {
                            icon: <Linkedin />,
                            color: "bg-blue-500 hover:bg-blue-600",
                            glowColor: "rgba(59, 130, 246, 0.5)"
                          },
                          {
                            icon: <Github />,
                            color: "bg-gray-800 hover:bg-gray-900",
                            glowColor: "rgba(75, 85, 99, 0.5)"
                          },
                          {
                            icon: <Twitter />,
                            color: "bg-blue-400 hover:bg-blue-500",
                            glowColor: "rgba(96, 165, 250, 0.5)"
                          }
                        ].map((social, index) => (
                          <motion.a
                            key={index}
                            href="#"
                            className={`w-12 h-12 ${social.color} text-white rounded-lg flex items-center justify-center transition-all duration-200 relative overflow-hidden`}
                            whileHover={{
                              scale: 1.1,
                              y: -5,
                              boxShadow: `0 10px 30px ${social.glowColor}`
                            }}
                            whileTap={{ scale: 0.9 }}
                          >
                            {social.icon}
                            <motion.div
                              className="absolute inset-0 bg-white opacity-0"
                              whileHover={{ opacity: 0.1 }}
                              transition={{ duration: 0.2 }}
                            />
                          </motion.a>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </InteractiveCard>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <ParticleSystem count={10} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-muted-foreground">
              © 2024 Avinash Kumar. Built with{" "}
              <span className="text-red-500">❤</span> using React & Tailwind CSS
            </p>
            
            <div className="flex justify-center mt-4">
              <motion.div
                className="flex space-x-1"
                animate={{
                  opacity: [0.5, 1, 0.5],
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <div
                  className="w-2 h-2 bg-secondary rounded-full"
                  style={{ animationDelay: "0.2s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-accent rounded-full"
                  style={{ animationDelay: "0.4s" }}
                ></div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </footer>

      {/* Floating Scroll to Top Button */}
      <div className="fixed bottom-8 right-8 z-40">
        <motion.div
          className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full shadow-lg cursor-pointer opacity-20 hover:opacity-80 transition-opacity duration-300"
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{
            rotate: { duration: 10, repeat: Infinity, ease: "linear" },
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
          whileHover={{ scale: 1.2 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="w-full h-full flex items-center justify-center">
            <ChevronDown className="w-6 h-6 text-white transform rotate-180" />
          </div>
        </motion.div>
      </div>
    </div>
  )
}
