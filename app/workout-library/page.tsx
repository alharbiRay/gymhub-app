import type { Metadata } from 'next'
import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'
import WorkoutLibraryClient from '@/app/components/workout-library/WorkoutLibraryClient'

export const metadata: Metadata = {
  title: 'Workout Library — GymHub',
  description: '500+ expert-designed exercises filtered by muscle group, difficulty, and equipment. Video guides for every movement.',
}

export default function WorkoutLibraryPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#050508]">
        <WorkoutLibraryClient />
      </main>
      <Footer />
    </>
  )
}
