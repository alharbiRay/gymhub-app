import type { Metadata } from 'next'
import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'
import GymFinderClient from '@/app/components/gym-finder/GymFinderClient'

export const metadata: Metadata = {
  title: 'Gym Finder — GymHub',
  description: 'Find the perfect gym near you. Filter by price, amenities, distance, and rating across 2,500+ partner gyms.',
}

export default function GymFinderPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#050508]">
        <GymFinderClient />
      </main>
      <Footer />
    </>
  )
}
