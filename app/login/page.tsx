import type { Metadata } from 'next'
import AuthClient from '@/app/components/auth/AuthClient'

export const metadata: Metadata = {
  title: 'Sign In — GymHub',
  description: 'Sign in to your GymHub account and continue your fitness journey.',
}

export default function LoginPage() {
  return <AuthClient initialMode="login" />
}
