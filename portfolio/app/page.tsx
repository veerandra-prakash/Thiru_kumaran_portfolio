"use client"

import { ParallaxBackground } from "@/components/parallax-background"
import { Navigation } from "@/components/navigation"
import { ScrollProgress } from "@/components/scroll-progress"
import { HeroSection } from "@/components/hero-section"
import { EducationSection } from "@/components/education-section"
import { ProjectsSection } from "@/components/projects-section"
import { SkillsSection } from "@/components/skills-section"
import { CertificationsSection } from "@/components/certifications-section"
import { CodingProfilesSection } from "@/components/coding-profiles-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function PortfolioPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* Background effects */}
      <ParallaxBackground />
      
      {/* Scroll progress indicator */}
      <ScrollProgress />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main content */}
      <div className="relative z-10">
        <section id="hero">
          <HeroSection />
        </section>
        
        <EducationSection />
        
        <ProjectsSection />
        
        <SkillsSection />
        
        <CertificationsSection />
        
        <CodingProfilesSection />
        
        <ContactSection />
        
        <Footer />
      </div>
    </main>
  )
}
