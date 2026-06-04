"use client"

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion"
import { useRef, useEffect } from "react"

const skills = {
  languages: {
    title: "Languages",
    items: [
      { name: "Python", level: 85 },
      { name: "Java", level: 80 },
      { name: "C", level: 75 },
      { name: "C++", level: 75 },
    ]
  },
  concepts: {
    title: "Concepts",
    items: [
      { name: "OOP", level: 90 },
      { name: "DBMS", level: 85 },
      { name: "DSA", level: 80 },
    ]
  },
  databases: {
    title: "Databases",
    items: [
      { name: "MongoDB", level: 80 },
      { name: "MySQL", level: 85 },
    ]
  },
  tools: {
    title: "Tools",
    items: [
      { name: "VS Code", level: 90 },
      { name: "GitHub", level: 85 },
      { name: "Canva", level: 75 },
    ]
  },
  frameworks: {
    title: "Frameworks",
    items: [
      { name: "React.js", level: 80 },
      { name: "Node.js", level: 75 },
      { name: "Express.js", level: 75 },
      { name: "Spring Boot", level: 70 },
    ]
  }
}

function AnimatedCounter({ value, inView }: { value: number; inView: boolean }) {
  const count = useMotionValue(0)
  const rounded = useTransform(count, Math.round)
  
  useEffect(() => {
    if (inView) {
      const animation = animate(count, value, { duration: 1.5, ease: "easeOut" })
      return animation.stop
    }
  }, [count, value, inView])
  
  return <motion.span>{rounded}</motion.span>
}

function SkillBar({ name, level, index, inView }: { name: string; level: number; index: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-xs font-mono text-primary">
          <AnimatedCounter value={level} inView={inView} />%
        </span>
      </div>
      <div className="h-2 rounded-full bg-secondary overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ delay: index * 0.1 + 0.3, duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  )
}

function SkillOrb({ name, level, index, inView }: { name: string; level: number; index: number; inView: boolean }) {
  const size = 60 + (level / 100) * 40
  
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
      transition={{ 
        delay: index * 0.1, 
        duration: 0.5,
        type: "spring",
        stiffness: 200
      }}
      whileHover={{ scale: 1.15, zIndex: 10 }}
      className="relative group cursor-pointer"
      style={{ width: size, height: size }}
    >
      <motion.div
        className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 backdrop-blur-sm border border-primary/30"
        animate={{ 
          boxShadow: [
            "0 0 20px var(--primary)",
            "0 0 40px var(--primary)",
            "0 0 20px var(--primary)"
          ]
        }}
        transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-medium text-foreground text-center px-1">{name}</span>
      </div>
      <motion.div
        className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-primary font-mono opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
      >
        {level}%
      </motion.div>
    </motion.div>
  )
}

export function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  return (
    <section id="skills" className="py-20 md:py-32 px-4 relative overflow-hidden">
      <div className="max-w-6xl mx-auto" ref={ref}>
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
            Technical Expertise
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 text-balance">
            Skills & Technologies
          </h2>
        </motion.div>
        
        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(skills).map(([key, category], categoryIndex) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: categoryIndex * 0.15, duration: 0.5 }}
              className="group relative p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-300"
            >
              {/* Background glow */}
              <motion.div
                className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity"
              />
              
              <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                <motion.span
                  className="w-2 h-2 rounded-full bg-primary"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                {category.title}
              </h3>
              
              <div className="space-y-4">
                {category.items.map((skill, index) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    index={index}
                    inView={isInView}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Floating orbs visualization */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-16 flex flex-wrap justify-center gap-6 items-center"
        >
          {[...skills.languages.items, ...skills.frameworks.items].map((skill, index) => (
            <SkillOrb
              key={skill.name}
              name={skill.name}
              level={skill.level}
              index={index}
              inView={isInView}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
