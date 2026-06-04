"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Award, Calendar, ExternalLink, CheckCircle2 } from "lucide-react"

const certifications = [
  {
    title: "Completion of C Training",
    issuer: "IIT Bombay",
    year: "2024",
    icon: "🎓"
  },
  {
    title: "Completion of C++ Training",
    issuer: "IIT Bombay",
    year: "2024",
    icon: "🎓"
  },
  {
    title: "Mastering Data Structures & Algorithm",
    subtitle: "Using C and C++",
    year: "2025",
    icon: "📊"
  },
  {
    title: "Completion of Python for Beginners",
    year: "2025",
    icon: "🐍"
  },
  {
    title: "Java Programmer",
    subtitle: "From Scratch to Advanced",
    year: "2025",
    icon: "☕"
  }
]

const internship = {
  title: "MERN with AWS Cloud",
  company: "Better Tomorrow",
  date: "December 2025",
  description: "Gained practical knowledge with hands-on experience in building full-stack web application using MongoDB, Express.js, React.js, and Node.js.",
  skills: ["MongoDB", "Express.js", "React.js", "Node.js", "AWS Cloud"]
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 20, rotateX: -10 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1]
    }
  }
}

export function CertificationsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  return (
    <section id="certifications" className="py-20 md:py-32 px-4 relative">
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
            Learning & Growth
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 text-balance">
            Certifications & Experience
          </h2>
        </motion.div>
        
        {/* Internship highlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <motion.div
            className="relative p-6 md:p-8 rounded-3xl bg-gradient-to-br from-primary/10 via-card/50 to-accent/10 backdrop-blur-sm border border-primary/30 overflow-hidden"
            whileHover={{ borderColor: "var(--primary)" }}
          >
            {/* Animated background */}
            <motion.div
              className="absolute inset-0 opacity-30"
              animate={{
                background: [
                  "radial-gradient(circle at 0% 0%, var(--primary) 0%, transparent 50%)",
                  "radial-gradient(circle at 100% 100%, var(--primary) 0%, transparent 50%)",
                  "radial-gradient(circle at 0% 0%, var(--primary) 0%, transparent 50%)"
                ]
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
            
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <motion.div
                  className="p-4 rounded-2xl bg-primary/20 w-fit"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Award className="w-10 h-10 text-primary" />
                </motion.div>
                
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-xl md:text-2xl font-bold text-foreground">
                      {internship.title}
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                      Internship
                    </span>
                  </div>
                  <p className="text-primary font-medium mb-2">{internship.company}</p>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                    <Calendar className="w-4 h-4" />
                    {internship.date}
                  </div>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {internship.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {internship.skills.map((skill, i) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="px-3 py-1.5 rounded-lg bg-card border border-border/50 text-foreground/80 text-xs font-mono"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
        
        {/* Certifications grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative p-5 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-300"
            >
              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity"
              />
              
              <div className="relative z-10">
                <div className="flex items-start gap-3">
                  <motion.span
                    className="text-2xl"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  >
                    {cert.icon}
                  </motion.span>
                  
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground text-sm leading-tight mb-1">
                      {cert.title}
                    </h4>
                    {cert.subtitle && (
                      <p className="text-xs text-muted-foreground mb-2">{cert.subtitle}</p>
                    )}
                    <div className="flex items-center gap-2 text-xs">
                      {cert.issuer && (
                        <span className="text-primary font-medium">{cert.issuer}</span>
                      )}
                      <span className="text-muted-foreground font-mono">{cert.year}</span>
                    </div>
                  </div>
                  
                  <CheckCircle2 className="w-5 h-5 text-primary/50 group-hover:text-primary transition-colors" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
