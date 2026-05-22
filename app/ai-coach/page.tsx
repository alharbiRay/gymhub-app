import type { Metadata } from 'next'
import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'
import AICoachClient from '@/app/components/ai-coach/AICoachClient'

export const metadata: Metadata = {
  title: 'AI Coach — GymHub',
  description: 'Get personalized fitness guidance, generate custom workout plans, and track your progress with GymHub\'s AI-powered coaching system.',
}

export default function AICoachPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#050508]">
        <AICoachClient />
      </main>
      <Footer />
    </>
  )
}
