"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ExternalLink, Github, ChevronRight, Layers, Database, Code2 } from "lucide-react"

const projects = [
  {
    title: "Smart Course Feedback System",
    description: "A full-stack web application that enables students to submit anonymous course feedback and provides real-time analytics for faculty and administrators. The system collects, processes, and visualizes feedback data, helping institutions identify teaching and course improvement opportunities.",
    tech: ["React.js", "Node.js", "MongoDB", "Express.js", "Chart.js"],
    category: "Full Stack",
    icon: Layers,
    color: "primary",
    features: ["Anonymous Feedback", "Real-time Analytics", "Data Visualization", "Admin Dashboard"]
  },
  {
    title: "Wishlist & Notification System",
    description: "Spring Boot project designed for an e-commerce platform, enabling users to manage product wishlists and receive automatic notifications for events such as price drops or stock availability updates. Integrates robust backend logic with a rich API.",
    tech: ["Java", "Spring Boot", "REST API", "JPA", "MySQL"],
    category: "Backend",
    icon: Database,
    color: "accent",
    features: ["Price Drop Alerts", "Stock Notifications", "Wishlist Management", "Email Integration"]
  },
  {
    title: "Smart Land Allocation for Urban Planning",
    description: "Strategic and efficient assignment of land for various uses using data-driven methods, advanced modeling tools, and sustainability principles to optimize city growth, resource use, and quality of life.",
    tech: ["Python", "Machine Learning", "Data Analysis", "Pandas", "NumPy"],
    category: "Python/ML",
    icon: Code2,
    color: "primary",
    features: ["Land Classification", "Resource Optimization", "Sustainability Analysis", "Urban Modeling"]
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3
    }
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  }
}

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  
  return (
    <section id="projects" className="py-20 md:py-32 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="text-primary font-mono text-sm tracking-widest uppercase"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Featured Work
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 text-balance">
            Projects
          </h2>
        </motion.div>
        
        {/* Projects grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative"
            >
              <motion.div
                className="relative p-6 md:p-8 rounded-3xl bg-card/50 backdrop-blur-sm border border-border/50 overflow-hidden"
                whileHover={{ 
                  borderColor: "var(--primary)",
                  transition: { duration: 0.3 }
                }}
              >
                {/* Background gradient on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />
                
                {/* Animated corner decoration */}
                <motion.div
                  className="absolute -top-20 -right-20 w-40 h-40 rounded-full"
                  style={{ backgroundColor: `var(--${project.color})`, opacity: 0.1 }}
                  animate={{ 
                    scale: hoveredIndex === index ? 1.5 : 1,
                    opacity: hoveredIndex === index ? 0.15 : 0.1
                  }}
                  transition={{ duration: 0.5 }}
                />
                
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start gap-4 mb-6">
                    <motion.div
                      className="p-4 rounded-2xl bg-primary/10 w-fit"
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <project.icon className="w-8 h-8 text-primary" />
                    </motion.div>
                    
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3 className="text-xl md:text-2xl font-bold text-foreground">
                          {project.title}
                        </h3>
                        <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono">
                          {project.category}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.features.map((feature, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-secondary/50 text-muted-foreground text-xs"
                      >
                        <ChevronRight className="w-3 h-3 text-primary" />
                        {feature}
                      </motion.span>
                    ))}
                  </div>
                  
                  {/* Tech stack */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-muted-foreground mr-2">Tech:</span>
                    {project.tech.map((tech, i) => (
                      <motion.span
                        key={i}
                        className="px-2 py-1 rounded-md bg-card border border-border/50 text-foreground/80 text-xs font-mono"
                        whileHover={{ 
                          backgroundColor: "var(--primary)",
                          color: "var(--primary-foreground)",
                          scale: 1.05
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
                
                {/* Hover line animation */}
                <motion.div
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-accent"
                  initial={{ width: "0%" }}
                  animate={{ width: hoveredIndex === index ? "100%" : "0%" }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
