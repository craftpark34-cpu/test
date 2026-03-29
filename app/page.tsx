import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ConceptSection } from "@/components/concept-section"
import { ServicesSection } from "@/components/services-section"
import { AchievementsSection } from "@/components/achievements-section"
import { PricingSection } from "@/components/pricing-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Header />
      <HeroSection />
      <ConceptSection />
      <ServicesSection />
      <AchievementsSection />
      <PricingSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
