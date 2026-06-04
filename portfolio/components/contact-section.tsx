"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Mail, Phone, MapPin, ArrowUpRight, Sparkles } from "lucide-react"

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "thirukumaran.v2024cse@sece.ac.in",
    href: null
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9943433777",
    href: null
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Tamil Nadu, India",
    href: null
  }
]

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isHovering, setIsHovering] = useState<string | null>(null)
  
  return (
    <section id="contact" className="py-20 md:py-32 px-4 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      </div>
      
      <div className="max-w-4xl mx-auto relative z-10" ref={ref}>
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
            <Sparkles className="w-4 h-4" />
            Get In Touch
          </motion.span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-balance">
            {"Let's Connect"}
          </h2>
          <p className="text-muted-foreground mt-6 max-w-xl mx-auto text-base md:text-lg">
            {"I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision."}
          </p>
        </motion.div>
        
        {/* Contact cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="grid sm:grid-cols-3 gap-4 md:gap-6"
        >
          {contactInfo.map((info, index) => (
            <motion.div
              key={info.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              onMouseEnter={() => setIsHovering(info.label)}
              onMouseLeave={() => setIsHovering(null)}
              className="group"
            >
              {info.href ? (
                <a
                  href={info.href}
                  className="flex flex-col items-center text-center p-6 md:p-8 rounded-2xl bg-card/60 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-300 h-full"
                >
                  <motion.div
                    className="p-4 rounded-xl bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors"
                    animate={{ rotate: isHovering === info.label ? 360 : 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <info.icon className="w-6 h-6 text-primary" />
                  </motion.div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2 font-mono">{info.label}</p>
                  <p className="text-foreground font-medium text-sm md:text-base break-all">{info.value}</p>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary mt-3 transition-colors" />
                </a>
              ) : (
                <div className="flex flex-col items-center text-center p-6 md:p-8 rounded-2xl bg-card/60 backdrop-blur-sm border border-border/50 h-full">
                  <div className="p-4 rounded-xl bg-accent/10 mb-4">
                    <info.icon className="w-6 h-6 text-accent" />
                  </div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2 font-mono">{info.label}</p>
                  <p className="text-foreground font-medium text-sm md:text-base">{info.value}</p>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
        
        {/* Availability status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-card/60 backdrop-blur-sm border border-border/50">
            <motion.div
              className="w-3 h-3 rounded-full bg-primary"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [1, 0.7, 1]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-sm text-muted-foreground">Available for new opportunities</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
