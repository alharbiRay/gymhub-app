'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { User } from '@supabase/supabase-js'

const navLinks = [
  { href: '/#features',       label: 'Features'     },
  { href: '/gym-finder',      label: 'Gym Finder'   },
  { href: '/workout-library', label: 'Workouts'     },
  { href: '/supplements',     label: 'Supplements'  },
  { href: '/nutrition',       label: 'Nutrition'    },
  { href: '/ai-coach',        label: 'AI Coach'     },
  { href: '/store',           label: 'Store'        },
]

function DumbbellIcon() {
  return (
    <svg viewBox="0 0 80 40" fill="currentColor" className="w-5 h-3">
      <rect x="0"  y="10" width="10" height="20" rx="3" />
      <rect x="8"  y="6"  width="8"  height="28" rx="2" />
      <rect x="16" y="14" width="48" height="12" rx="3" />
      <rect x="64" y="6"  width="8"  height="28" rx="2" />
      <rect x="70" y="10" width="10" height="20" rx="3" />
    </svg>
  )
}

export default function Navbar() {
  const router = useRouter()
  const [isOpen, setIsOpen]     = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [user, setUser]         = useState<User | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const supabase = createClient()

    supabase.auth.getUser().then(({ data }) => setUser(data.user))

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  // Derive initials from email or user_metadata name
  const displayName = user?.user_metadata?.full_name as string | undefined
  const initials = displayName
    ? displayName.split(' ').map((w: string) => w[0]).join('').slice(0, 2).toUpperCase()
    : user?.email?.slice(0, 2).toUpperCase() ?? ''

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 nav-blur transition-all duration-300 ${
        scrolled
          ? 'bg-[#050508]/88 border-b border-white/[0.06]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* ── Logo ── */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center text-white shadow-lg group-hover:shadow-orange-500/40 transition-shadow duration-300">
              <DumbbellIcon />
            </div>
            <span className="text-xl font-black tracking-tight text-white">
              Gym<span className="text-orange-500">Hub</span>
            </span>
          </Link>

          {/* ── Desktop links ── */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-400 hover:text-white text-sm font-medium transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-orange-500 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* ── Desktop CTAs ── */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-gray-400 hover:text-white text-sm font-medium transition-colors duration-200"
                >
                  Dashboard
                </Link>
                {/* Avatar + sign out */}
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center text-white text-xs font-black select-none">
                    {initials}
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="text-gray-500 hover:text-red-400 text-sm font-medium transition-colors duration-200"
                  >
                    Sign out
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-gray-400 hover:text-white text-sm font-medium transition-colors duration-200"
                >
                  Sign in
                </Link>
                <Link
                  href="/signup"
                  className="btn-primary text-white text-sm font-bold px-5 py-2.5 rounded-xl"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            onClick={() => setIsOpen((v) => !v)}
            className="lg:hidden text-gray-400 hover:text-white transition-colors p-1"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* ── Mobile drawer ── */}
        {isOpen && (
          <div className="lg:hidden border-t border-white/[0.06] pb-5 pt-3">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-white hover:bg-white/5 text-sm font-medium px-3 py-2.5 rounded-lg transition-all duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-2 pt-4 mt-2 border-t border-white/[0.06]">
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="text-gray-400 text-sm font-medium px-3 py-2.5"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => { setIsOpen(false); handleSignOut() }}
                    className="text-left text-red-400 text-sm font-medium px-3 py-2.5"
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="text-gray-400 text-sm font-medium px-3 py-2.5">
                    Sign in
                  </Link>
                  <Link
                    href="/signup"
                    className="btn-primary text-white text-sm font-bold px-5 py-3 rounded-xl text-center"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
