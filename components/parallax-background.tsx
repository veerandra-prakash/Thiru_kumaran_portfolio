"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState, useEffect } from "react"

export function ParallaxBackground() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll()
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 180])
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -90])
  
  return (
    <div ref={ref} className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Main gradient orbs */}
      <motion.div
        style={{ y: y1 }}
        className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-primary/15 to-transparent blur-3xl"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute top-1/2 -left-48 w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-accent/10 to-transparent blur-3xl"
      />
      <motion.div
        style={{ y: y1 }}
        className="absolute bottom-0 right-1/3 w-[350px] h-[350px] rounded-full bg-gradient-to-t from-primary/8 to-transparent blur-3xl"
      />
      
      {/* Subtle grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:80px_80px]" />
      
      {/* Animated geometric shapes */}
      {mounted && (
        <>
          <motion.div
            style={{ rotate: rotate1 }}
            className="absolute top-1/4 right-1/4 w-32 h-32 border border-primary/10 rounded-lg"
          />
          <motion.div
            style={{ rotate: rotate2 }}
            className="absolute bottom-1/3 left-1/5 w-24 h-24 border border-accent/10 rounded-full"
          />
          <motion.div
            className="absolute top-2/3 right-1/5 w-2 h-2 bg-primary/40 rounded-full"
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.4, 0.8, 0.4]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-1/3 left-1/3 w-1.5 h-1.5 bg-accent/50 rounded-full"
            animate={{ 
              scale: [1, 2, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/3 w-1 h-1 bg-primary/60 rounded-full"
            animate={{ 
              scale: [1, 1.8, 1],
              opacity: [0.6, 1, 0.6]
            }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
          />
        </>
      )}
      
      {/* Noise texture overlay */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
      }} />
    </div>
  )
}
