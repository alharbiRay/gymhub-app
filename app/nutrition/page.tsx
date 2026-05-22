import type { Metadata } from 'next'
import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'
import NutritionClient from '@/app/components/nutrition/NutritionClient'

export const metadata: Metadata = {
  title: 'Nutrition & Meal Tracker — GymHub',
  description: 'Track your daily meals, hit your macro goals, and stay hydrated. Log protein, carbs, fats, calories, and water intake in one place.',
}

export default function NutritionPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#050508]">
        <NutritionClient />
      </main>
      <Footer />
    </>
  )
}
