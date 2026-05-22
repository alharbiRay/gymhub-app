import type { Metadata } from 'next'
import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'
import SupplementsClient from '@/app/components/supplements/SupplementsClient'

export const metadata: Metadata = {
  title: 'Supplements Comparison — GymHub',
  description: 'Compare top-rated protein powders, creatine, and vitamins side-by-side. Find the best supplements for your fitness goals with expert ratings and detailed pros/cons.',
}

export default function SupplementsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#050508]">
        <SupplementsClient />
      </main>
      <Footer />
    </>
  )
}
