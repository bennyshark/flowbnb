import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import HeroSection from '../components/landing/HeroSection'
import CategoriesSection from '../components/landing/CategoriesSection'
import HowItWorks from '../components/landing/HowItWorks'
import CTASection from '../components/landing/CTASection'

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar sits over the hero (transparent → solid on scroll) */}
      <Navbar />

      <main className="flex-1">
        {/* 1. Full-screen hero with search */}
        <HeroSection />

        {/* 2. Category type pills */}
        <CategoriesSection />

        {/* 3. How it works — guest steps + host pitch */}
        <HowItWorks />

        {/* 4. Stats + big CTA banner */}
        <CTASection />
      </main>

      <Footer />
    </div>
  )
}