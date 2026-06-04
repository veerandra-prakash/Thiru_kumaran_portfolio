"use client"

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion"
import { useRef, useEffect } from "react"
import { Code, Trophy, TrendingUp, ExternalLink, Zap } from "lucide-react"

const codingProfiles = [
  {
    platform: "LeetCode",
    icon: Code,
    problems: 60,
    rank: 2417194,
    color: "primary",
    link: "https://leetcode.com/u/Thiru_V/",
    description: "Problem solving with focus on algorithms and data structures"
  },
  {
    platform: "SkillRack",
    icon: Trophy,
    problems: 880,
    rank: 30605,
    color: "accent",
    link: "https://www.skillrack.com/faces/resume.xhtml?id=515106&key=********",
    description: "Consistent practice in competitive programming challenges"
  }
]

function AnimatedNumber({ value, inView, suffix = "" }: { value: number; inView: boolean; suffix?: string }) {
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v).toLocaleString())
  
  useEffect(() => {
    if (inView) {
      const animation = animate(count, value, { 
        duration: 2, 
        ease: "easeOut"
      })
      return animation.stop
    }
  }, [count, value, inView])
  
  return (
    <span className="tabular-nums">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  )
}

export function CodingProfilesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  return (
    <section id="coding-profiles" className="py-20 md:py-32 px-4 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-sm tracking-widest uppercase mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Zap className="w-4 h-4" />
            Problem Solving Journey
          </motion.span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-balance">
            Coding Profiles
          </h2>
        </motion.div>
        
        {/* Stats cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {codingProfiles.map((profile, index) => (
            <motion.a
              key={profile.platform}
              href={profile.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="group relative block"
            >
              <motion.div
                className="relative p-6 md:p-8 rounded-2xl bg-card/60 backdrop-blur-sm border border-border/50 overflow-hidden transition-all duration-500 hover:border-primary/50"
                whileHover={{ y: -5 }}
              >
                {/* Animated gradient on hover */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(135deg, ${profile.color === 'primary' ? 'var(--primary)' : 'var(--accent)'} 0%, transparent 60%)`,
                    opacity: 0.05
                  }}
                />
                
                {/* Glow effect */}
                <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 ${profile.color === 'primary' ? 'bg-primary' : 'bg-accent'}`} />
                
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <motion.div
                        className={`p-4 rounded-xl ${profile.color === 'primary' ? 'bg-primary/15' : 'bg-accent/15'}`}
                        whileHover={{ rotate: 10, scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <profile.icon className={`w-7 h-7 ${profile.color === 'primary' ? 'text-primary' : 'text-accent'}`} />
                      </motion.div>
                      <div>
                        <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">{profile.platform}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{profile.description}</p>
                      </div>
                    </div>
                    
                    <motion.div
                      className="p-2 rounded-lg bg-secondary/50 text-muted-foreground group-hover:text-primary group-hover:bg-primary/10 transition-all"
                      whileHover={{ scale: 1.1, rotate: -10 }}
                    >
                      <ExternalLink className="w-5 h-5" />
                    </motion.div>
                  </div>
                  
                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <motion.div
                      className="p-4 rounded-xl bg-secondary/40 border border-border/30"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className={`w-4 h-4 ${profile.color === 'primary' ? 'text-primary' : 'text-accent'}`} />
                        <span className="text-xs text-muted-foreground uppercase tracking-wider font-mono">Problems</span>
                      </div>
                      <div className={`text-3xl md:text-4xl font-bold ${profile.color === 'primary' ? 'text-primary' : 'text-accent'}`}>
                        <AnimatedNumber value={profile.problems} inView={isInView} suffix="+" />
                      </div>
                    </motion.div>
                    
                    <motion.div
                      className="p-4 rounded-xl bg-secondary/40 border border-border/30"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Trophy className="w-4 h-4 text-accent" />
                        <span className="text-xs text-muted-foreground uppercase tracking-wider font-mono">Rank</span>
                      </div>
                      <div className="text-3xl md:text-4xl font-bold text-foreground">
                        #<AnimatedNumber value={profile.rank} inView={isInView} />
                      </div>
                    </motion.div>
                  </div>
                </div>
                
                {/* Bottom accent line */}
                <motion.div
                  className={`absolute bottom-0 left-0 right-0 h-1 ${profile.color === 'primary' ? 'bg-gradient-to-r from-primary via-accent to-primary' : 'bg-gradient-to-r from-accent via-primary to-accent'}`}
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ delay: index * 0.2 + 0.5, duration: 0.8 }}
                  style={{ transformOrigin: "left" }}
                />
              </motion.div>
            </motion.a>
          ))}
        </div>
        
        {/* Total problems counter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-12 text-center"
        >
          <motion.div
            className="inline-flex flex-col items-center gap-3 p-8 rounded-2xl bg-gradient-to-br from-card/80 to-secondary/30 backdrop-blur-sm border border-border/50"
            whileHover={{ scale: 1.02, borderColor: "var(--primary)" }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-sm text-muted-foreground uppercase tracking-widest font-mono">Total Problems Solved</span>
            <motion.span
              className="text-5xl md:text-7xl font-bold"
              style={{
                background: "linear-gradient(135deg, var(--primary) 0%, var(--accent) 50%, var(--primary) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                backgroundSize: "200% 200%"
              }}
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <AnimatedNumber value={940} inView={isInView} suffix="+" />
            </motion.span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
