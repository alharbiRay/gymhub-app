import Navbar from '@/app/components/Navbar'
import HeroSection from '@/app/components/HeroSection'
import FeaturesSection from '@/app/components/FeaturesSection'
import Footer from '@/app/components/Footer'

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col">
        <HeroSection />
        <FeaturesSection />
      </main>
      <Footer />
    </>
  )
}
