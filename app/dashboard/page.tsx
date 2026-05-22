import type { Metadata } from 'next'
import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'
import DashboardClient from '@/app/components/dashboard/DashboardClient'

export const metadata: Metadata = {
  title: 'Dashboard — GymHub',
  description: 'Your personal fitness dashboard. Track workouts, calories, progress charts, and all your GymHub activity in one place.',
}

export default function DashboardPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#050508]">
        <DashboardClient />
      </main>
      <Footer />
    </>
  )
}
