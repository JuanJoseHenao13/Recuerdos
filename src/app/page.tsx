// Página principal - Tus Recuerdos
import HeroSection from '@/components/home/HeroSection'
import ServicesSection from '@/components/home/ServicesSection'
import HowItWorksSection from '@/components/home/HowItWorksSection'
import GallerySection from '@/components/home/GallerySection'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import FinalCTASection from '@/components/home/FinalCTASection'
import FooterSection from '@/components/home/FooterSection'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Main Content */}
      <HeroSection />
      <ServicesSection />
      <HowItWorksSection />
      <GallerySection />
      <TestimonialsSection />
      <FinalCTASection />
      <FooterSection />
    </main>
  )
}
