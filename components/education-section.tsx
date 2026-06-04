"use client"

import { motion, useInView } from "framer-motion"
import { GraduationCap, Calendar, Award } from "lucide-react"
import { useRef } from "react"

const education = [
  {
    degree: "BE Computer Science & Engineering",
    institution: "Sri Eshwar College of Engineering",
    year: "2024 - 2028",
    grade: "CGPA: 7.36",
    icon: GraduationCap,
    color: "primary"
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Annamalaiyaar Matric Higher Secondary School",
    year: "2022 - 2024",
    grade: "87%",
    icon: Award,
    color: "accent"
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "Annamalaiyaar Matric Higher Secondary School",
    year: "2021 - 2022",
    grade: "82%",
    icon: Award,
    color: "primary"
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

const cardVariants = {
  hidden: { opacity: 0, x: -50, rotateY: -15 },
  visible: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  }
}

export function EducationSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  return (
    <section id="education" className="py-20 md:py-32 px-4 relative">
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
            Academic Journey
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 text-balance">
            Education
          </h2>
        </motion.div>
        
        {/* Timeline */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative"
        >
          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-primary/20 origin-top hidden sm:block"
          />
          
          {education.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className={`relative flex flex-col sm:flex-row items-start sm:items-center mb-12 ${
                index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
              }`}
            >
              {/* Timeline dot */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : { scale: 0 }}
                transition={{ delay: 0.5 + index * 0.2, duration: 0.3 }}
                className={`absolute left-4 sm:left-1/2 sm:-translate-x-1/2 w-4 h-4 rounded-full bg-${item.color} border-4 border-background z-10 hidden sm:block`}
                style={{ backgroundColor: `var(--${item.color})` }}
              />
              
              {/* Card */}
              <motion.div
                className={`w-full sm:w-[calc(50%-2rem)] ${index % 2 === 0 ? "sm:pr-8 sm:text-right" : "sm:pl-8"} pl-8 sm:pl-0`}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="group relative p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-300">
                  {/* Glow effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className={`flex items-start gap-4 ${index % 2 === 0 ? "sm:flex-row-reverse" : ""}`}>
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="p-3 rounded-xl bg-primary/10 shrink-0"
                    >
                      <item.icon className="w-6 h-6 text-primary" />
                    </motion.div>
                    
                    <div className={`flex-1 ${index % 2 === 0 ? "sm:text-right" : ""}`}>
                      <h3 className="text-lg font-semibold text-foreground mb-1">
                        {item.degree}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-2">
                        {item.institution}
                      </p>
                      <div className={`flex items-center gap-4 text-sm ${index % 2 === 0 ? "sm:justify-end" : ""}`}>
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          {item.year}
                        </span>
                        <span className="px-2 py-1 rounded-full bg-primary/10 text-primary font-mono text-xs">
                          {item.grade}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              {/* Spacer for the other side */}
              <div className="hidden sm:block sm:w-[calc(50%-2rem)]" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
