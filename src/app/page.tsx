// Página principal - Tus Recuerdos
import PremiumHeroSection from '@/components/home/PremiumHeroSection'
import PremiumServicesSection from '@/components/home/PremiumServicesSection'
import HowItWorksSection from '@/components/home/HowItWorksSection'
import TransformacionesSection from '@/components/home/TransformacionesSection'
import GallerySection from '@/components/home/GallerySection'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import FinalCTASection from '@/components/home/FinalCTASection'
import FooterSection from '@/components/home/FooterSection'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <PremiumHeroSection />
      <PremiumServicesSection />
      <HowItWorksSection />
      <TransformacionesSection />
      <GallerySection />
      <TestimonialsSection />
      <FinalCTASection />
      <FooterSection />
    </main>
  )
}
