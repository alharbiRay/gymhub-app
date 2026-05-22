import type { Metadata } from 'next'
import AuthClient from '@/app/components/auth/AuthClient'

export const metadata: Metadata = {
  title: 'Create Account — GymHub',
  description: 'Join 50,000+ athletes on GymHub. Create your free account and start training smarter today.',
}

export default function SignupPage() {
  return <AuthClient initialMode="signup" />
}
