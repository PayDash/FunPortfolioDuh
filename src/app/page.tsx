import CustomCursor from "@/components/custom-cursor"
import MatrixRain from "@/components/matrix-rain"
import FloatingOrbs from "@/components/floating-orbs"
import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import AboutSection from "@/components/about"
import SkillsSection from "@/components/skills"
import ProjectsSection from "@/components/projects"
import ChaosSection from "@/components/chaos"
import ContactSection from "@/components/contact"
import Footer from "@/components/footer"
import StatsSection from "@/components/stats"

export default function Home() {
  return (
    <>
      <CustomCursor />
      <MatrixRain />
      <FloatingOrbs />
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <SkillsSection />
        <StatsSection />
        <ProjectsSection />
        <ChaosSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
