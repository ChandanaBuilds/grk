import { Navigation } from '@/components/Navigation'
import { HeroSection } from '@/components/HeroSection'
import { AboutSection } from '@/components/AboutSection'
import { ProjectsSection } from '@/components/ProjectsSection'
import { AmenitiesSection } from '@/components/AmenitiesSection'
import { ContactSection } from '@/components/ContactSection'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <main className="w-full">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <AmenitiesSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
