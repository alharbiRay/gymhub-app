import type { Metadata } from 'next'
import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'
import StoreClient from '@/app/components/store/StoreClient'

export const metadata: Metadata = {
  title: 'Store — GymHub',
  description: 'Shop premium gym accessories: clothing, belts, gloves, bags, and equipment. Gear up and train harder.',
}

export default function StorePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#050508]">
        <StoreClient />
      </main>
      <Footer />
    </>
  )
}
