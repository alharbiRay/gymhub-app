'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

// ─── Types ────────────────────────────────────────────────────────────────────

type Mode = 'login' | 'signup'

interface Fields {
  name:     string
  email:    string
  password: string
  confirm:  string
  remember: boolean
  terms:    boolean
}

interface Errors {
  name?:     string
  email?:    string
  password?: string
  confirm?:  string
  terms?:    string
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function isEmailValid(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
}

function pwStrength(pw: string): { score: number; label: string; color: string } {
  let s = 0
  if (pw.length >= 8)           s++
  if (pw.length >= 12)          s++
  if (/[A-Z]/.test(pw))        s++
  if (/[0-9]/.test(pw))        s++
  if (/[^A-Za-z0-9]/.test(pw)) s++
  if (s <= 1) return { score: s, label: 'Weak',   color: '#f43f5e' }
  if (s <= 2) return { score: s, label: 'Fair',   color: '#f59e0b' }
  if (s <= 3) return { score: s, label: 'Good',   color: '#22c55e' }
  return            { score: s, label: 'Strong', color: '#10b981' }
}

function validate(f: Fields, mode: Mode): Errors {
  const e: Errors = {}
  if (mode === 'signup') {
    if (!f.name.trim())             e.name = 'Full name is required'
    else if (f.name.trim().length < 2) e.name = 'Name must be at least 2 characters'
  }
  if (!f.email.trim())              e.email = 'Email is required'
  else if (!isEmailValid(f.email))  e.email = 'Enter a valid email address'
  if (!f.password)                  e.password = 'Password is required'
  else if (mode === 'signup' && f.password.length < 8)
                                    e.password = 'Must be at least 8 characters'
  if (mode === 'signup') {
    if (!f.confirm)                 e.confirm = 'Please confirm your password'
    else if (f.confirm !== f.password) e.confirm = 'Passwords do not match'
    if (!f.terms)                   e.terms = 'You must accept the Terms to continue'
  }
  return e
}

// ─── Left panel content ───────────────────────────────────────────────────────

const FEATURES = [
  { emoji: '🤖', title: 'AI-Powered Coaching',  desc: 'Science-backed plans built around your goals' },
  { emoji: '🥗', title: 'Nutrition Tracker',    desc: 'Log meals, track macros, stay on target' },
  { emoji: '📍', title: 'Gym Finder',            desc: 'Discover top-rated gyms near you' },
  { emoji: '📈', title: 'Progress Analytics',   desc: 'PRs, streaks, body composition & more' },
]

// ─── Input field ─────────────────────────────────────────────────────────────

function Field({
  label, type = 'text', placeholder, value, onChange, onBlur,
  error, autoComplete, suffix,
}: {
  label: string
  type?: string
  placeholder: string
  value: string
  onChange: (v: string) => void
  onBlur: () => void
  error?: string
  autoComplete?: string
  suffix?: React.ReactNode
}) {
  const hasError = Boolean(error)
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-300 mb-1.5">{label}</label>
      <div className="relative">
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          onBlur={onBlur}
          autoComplete={autoComplete}
          className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all duration-200 pr-11"
          style={{
            background: hasError ? 'rgba(244,63,94,0.06)' : 'rgba(255,255,255,0.05)',
            border: `1px solid ${hasError ? 'rgba(244,63,94,0.5)' : 'rgba(255,255,255,0.1)'}`,
          }}
          onFocus={e => {
            e.currentTarget.style.borderColor = hasError ? 'rgba(244,63,94,0.7)' : 'rgba(249,115,22,0.5)'
            e.currentTarget.style.boxShadow   = hasError ? '0 0 0 3px rgba(244,63,94,0.08)' : '0 0 0 3px rgba(249,115,22,0.08)'
          }}
          onBlurCapture={e => {
            e.currentTarget.style.borderColor = hasError ? 'rgba(244,63,94,0.5)' : 'rgba(255,255,255,0.1)'
            e.currentTarget.style.boxShadow   = 'none'
          }}
        />
        {suffix && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">{suffix}</div>
        )}
      </div>
      {hasError && (
        <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
          <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </div>
  )
}

// ─── Eye icon ─────────────────────────────────────────────────────────────────

function EyeToggle({ show, onToggle }: { show: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      tabIndex={-1}
      className="text-gray-500 hover:text-gray-300 transition-colors"
    >
      {show ? (
        <svg className="w-4.5 h-4.5 w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
        </svg>
      ) : (
        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      )}
    </button>
  )
}

// ─── DumbbellIcon ─────────────────────────────────────────────────────────────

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

// ─── Main component ───────────────────────────────────────────────────────────

export default function AuthClient({ initialMode }: { initialMode: Mode }) {
  const router = useRouter()
  const [mode,        setMode]       = useState<Mode>(initialMode)
  const [visible,     setVisible]    = useState(true)
  const [loading,     setLoading]    = useState(false)
  const [success,     setSuccess]    = useState(false)
  const [serverError, setServerError]= useState<string | null>(null)
  const [showPw,      setShowPw]     = useState(false)
  const [showConfirm, setShowConfirm]= useState(false)
  const [touched,     setTouched]    = useState<Set<keyof Fields>>(new Set())
  const [errors,      setErrors]     = useState<Errors>({})
  const [fields,      setFields]     = useState<Fields>({
    name: '', email: '', password: '', confirm: '', remember: false, terms: false,
  })

  // Animated mode switch: fade-slide out → swap state → fade-slide in
  function switchMode(next: Mode) {
    if (next === mode || !visible) return
    setVisible(false)
    setTimeout(() => {
      setMode(next)
      setFields({ name: '', email: '', password: '', confirm: '', remember: false, terms: false })
      setErrors({})
      setTouched(new Set())
      setShowPw(false)
      setShowConfirm(false)
      setVisible(true)
    }, 280)
  }

  function touch(field: keyof Fields) {
    setTouched(prev => { const n = new Set(prev); n.add(field); return n })
  }

  function handleChange(field: keyof Fields, value: string | boolean) {
    const next = { ...fields, [field]: value }
    setFields(next)
    if (touched.has(field)) {
      const errs = validate(next, mode)
      setErrors(prev => ({ ...prev, [field]: errs[field as keyof Errors] }))
    }
  }

  function handleBlur(field: keyof Fields) {
    touch(field)
    const errs = validate(fields, mode)
    setErrors(prev => ({ ...prev, [field]: errs[field as keyof Errors] }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const allFields: (keyof Fields)[] = ['name', 'email', 'password', 'confirm', 'terms']
    setTouched(new Set(allFields))
    const errs = validate(fields, mode)
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setLoading(true)
    setServerError(null)
    const supabase = createClient()

    if (mode === 'signup') {
      const { error } = await supabase.auth.signUp({
        email: fields.email,
        password: fields.password,
        options: {
          data: { full_name: fields.name },
        },
      })
      if (error) {
        setServerError(error.message)
        setLoading(false)
        return
      }
      setSuccess(true)
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email: fields.email,
        password: fields.password,
      })
      if (error) {
        setServerError(error.message)
        setLoading(false)
        return
      }
      router.push('/dashboard')
      router.refresh()
    }

    setLoading(false)
  }

  async function handleGoogleSignIn() {
    const supabase = createClient()
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/dashboard` },
    })
  }

  const strength = pwStrength(fields.password)
  const showStrength = mode === 'signup' && fields.password.length > 0

  // ── Success screen ──────────────────────────────────────────────────────────
  if (success) {
    return (
      <div className="min-h-screen bg-[#050508] flex items-center justify-center px-4">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 60% 60% at 50% 40%, rgba(34,197,94,0.10) 0%, transparent 70%)',
        }} />
        <div className="relative text-center max-w-sm">
          {/* Animated check */}
          <div className="mx-auto mb-6 w-20 h-20 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.3)' }}>
            <svg className="w-10 h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-black text-white mb-3">
            {mode === 'signup' ? "You're in! 🎉" : 'Welcome back! 👋'}
          </h2>
          <p className="text-gray-400 text-sm mb-8 leading-relaxed">
            {mode === 'signup'
              ? 'Your GymHub account is ready. Start tracking workouts, meals, and more.'
              : 'Great to see you again. Your dashboard is ready.'}
          </p>
          <Link
            href="/dashboard"
            className="btn-primary inline-flex items-center gap-2 text-white font-bold px-8 py-3.5 rounded-xl text-sm"
          >
            Go to Dashboard
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    )
  }

  // ── Main layout ─────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#050508] flex">

      {/* ── Left panel (desktop) ── */}
      <div className="hidden lg:flex lg:w-[46%] xl:w-[42%] flex-col relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0" style={{
          background: `
            radial-gradient(ellipse 80% 60% at 20% 30%,  rgba(249,115,22,0.14) 0%, transparent 60%),
            radial-gradient(ellipse 60% 80% at 80% 70%,  rgba(139,92,246,0.12) 0%, transparent 60%),
            radial-gradient(ellipse 40% 40% at 50% 100%, rgba(59,130,246,0.07) 0%, transparent 60%),
            #050508
          `,
        }} />
        <div className="absolute inset-0 grid-pattern opacity-[0.35]" />

        {/* Decorative blurred orbs */}
        <div className="absolute top-20 left-10 w-48 h-48 rounded-full blur-3xl"
          style={{ background: 'rgba(249,115,22,0.08)' }} />
        <div className="absolute bottom-32 right-8 w-64 h-64 rounded-full blur-3xl"
          style={{ background: 'rgba(139,92,246,0.08)' }} />

        <div className="relative flex flex-col h-full px-10 xl:px-14 py-12">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group w-fit">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center text-white shadow-lg">
              <DumbbellIcon />
            </div>
            <span className="text-xl font-black tracking-tight text-white">
              Gym<span className="text-orange-500">Hub</span>
            </span>
          </Link>

          {/* Headline */}
          <div className="mt-16 xl:mt-20">
            <h2 className="text-4xl xl:text-5xl font-black text-white leading-tight mb-4">
              Your fitness{' '}
              <span className="gradient-text">journey</span>
              {' '}starts here.
            </h2>
            <p className="text-gray-400 text-base leading-relaxed max-w-sm">
              Join 50,000+ athletes who train smarter, eat better, and track every win with GymHub.
            </p>
          </div>

          {/* Feature cards */}
          <div className="mt-10 xl:mt-12 space-y-3 flex-1">
            {FEATURES.map(f => (
              <div
                key={f.title}
                className="flex items-center gap-4 px-4 py-3.5 rounded-2xl"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.18)' }}>
                  {f.emoji}
                </div>
                <div>
                  <p className="text-white text-sm font-bold leading-tight">{f.title}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-3 gap-4 pb-2">
            {[
              { value: '50k+',  label: 'Members'   },
              { value: '4.9★',  label: 'App Rating' },
              { value: '200+',  label: 'Workouts'   },
            ].map(s => (
              <div key={s.label} className="text-center">
                <p className="text-xl font-black stat-number">{s.value}</p>
                <p className="text-[11px] text-gray-600 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div
            className="mt-6 p-4 rounded-2xl"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <p className="text-gray-300 text-sm leading-relaxed italic">
              "Lost 28 lbs in 4 months. The AI coach finally made sense of nutrition for me."
            </p>
            <div className="flex items-center gap-2.5 mt-3">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)' }}>
                J
              </div>
              <div>
                <p className="text-white text-xs font-semibold">James K.</p>
                <div className="flex gap-0.5 mt-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className="w-2.5 h-2.5 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Right panel (form) ── */}
      <div className="flex-1 flex flex-col justify-center px-5 sm:px-10 lg:px-16 xl:px-20 py-10 relative">
        {/* Mobile-only grid + gradient */}
        <div className="absolute inset-0 grid-pattern opacity-[0.25] lg:hidden" />
        <div className="absolute inset-0 lg:hidden" style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(249,115,22,0.08) 0%, transparent 60%)',
        }} />

        <div className="relative w-full max-w-sm mx-auto">

          {/* Mobile logo */}
          <div className="flex items-center justify-center gap-2.5 mb-10 lg:hidden">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center text-white shadow-lg">
              <DumbbellIcon />
            </div>
            <span className="text-xl font-black tracking-tight text-white">
              Gym<span className="text-orange-500">Hub</span>
            </span>
          </div>

          {/* Mode toggle pills */}
          <div
            className="flex p-1 rounded-2xl mb-8"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            {(['login', 'signup'] as Mode[]).map(m => (
              <button
                key={m}
                onClick={() => switchMode(m)}
                className="flex-1 py-2.5 rounded-xl text-sm font-bold capitalize transition-all duration-300"
                style={mode === m
                  ? { background: 'linear-gradient(135deg,#f97316,#ea580c)', color: '#fff', boxShadow: '0 4px 16px rgba(249,115,22,0.35)' }
                  : { color: '#6b7280' }
                }
              >
                {m === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          {/* Animated form wrapper */}
          <div
            style={{
              opacity:    visible ? 1 : 0,
              transform:  visible ? 'translateY(0)' : 'translateY(10px)',
              transition: 'opacity 0.28s ease, transform 0.28s ease',
            }}
          >
            {/* Heading */}
            <div className="mb-7">
              <h1 className="text-2xl font-black text-white">
                {mode === 'login' ? 'Welcome back' : 'Create your account'}
              </h1>
              <p className="text-gray-500 text-sm mt-1.5">
                {mode === 'login'
                  ? "Sign in to continue your fitness journey"
                  : "Join 50,000+ members training smarter"}
              </p>
            </div>

            {/* ── Social buttons ── */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {/* Google */}
              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 w-[18px] h-[18px] flex-shrink-0">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Google
              </button>

              {/* Apple */}
              <button
                type="button"
                className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] flex-shrink-0" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.4c1.39.07 2.35.76 3.17.8 1.19-.24 2.32-.96 3.62-.84 1.54.18 2.7.74 3.45 1.85-3.14 1.87-2.39 5.98.71 7.14-.57 1.46-1.32 2.87-2.95 3.93zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                </svg>
                Apple
              </button>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
              <span className="text-gray-600 text-xs font-medium">or continue with email</span>
              <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
            </div>

            {/* ── Form ── */}
            <form onSubmit={handleSubmit} noValidate>
              <div className="space-y-4">

                {/* Name (signup only) */}
                {mode === 'signup' && (
                  <Field
                    label="Full Name"
                    placeholder="Alex Johnson"
                    value={fields.name}
                    onChange={v => handleChange('name', v)}
                    onBlur={() => handleBlur('name')}
                    error={touched.has('name') ? errors.name : undefined}
                    autoComplete="name"
                  />
                )}

                {/* Email */}
                <Field
                  label="Email Address"
                  type="email"
                  placeholder="you@example.com"
                  value={fields.email}
                  onChange={v => handleChange('email', v)}
                  onBlur={() => handleBlur('email')}
                  error={touched.has('email') ? errors.email : undefined}
                  autoComplete="email"
                />

                {/* Password */}
                <div>
                  <Field
                    label="Password"
                    type={showPw ? 'text' : 'password'}
                    placeholder={mode === 'signup' ? 'Min. 8 characters' : 'Your password'}
                    value={fields.password}
                    onChange={v => handleChange('password', v)}
                    onBlur={() => handleBlur('password')}
                    error={touched.has('password') ? errors.password : undefined}
                    autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                    suffix={<EyeToggle show={showPw} onToggle={() => setShowPw(v => !v)} />}
                  />

                  {/* Password strength meter */}
                  {showStrength && (
                    <div className="mt-2">
                      <div className="flex gap-1 mb-1">
                        {[1, 2, 3, 4, 5].map(i => (
                          <div
                            key={i}
                            className="flex-1 h-1 rounded-full transition-all duration-300"
                            style={{
                              background: i <= strength.score ? strength.color : 'rgba(255,255,255,0.08)',
                            }}
                          />
                        ))}
                      </div>
                      <p className="text-[11px] font-semibold" style={{ color: strength.color }}>
                        {strength.label}
                        {strength.score < 3 && (
                          <span className="text-gray-600 font-normal ml-1.5">
                            — add uppercase, numbers &amp; symbols
                          </span>
                        )}
                      </p>
                    </div>
                  )}
                </div>

                {/* Confirm password (signup only) */}
                {mode === 'signup' && (
                  <Field
                    label="Confirm Password"
                    type={showConfirm ? 'text' : 'password'}
                    placeholder="Re-enter your password"
                    value={fields.confirm}
                    onChange={v => handleChange('confirm', v)}
                    onBlur={() => handleBlur('confirm')}
                    error={touched.has('confirm') ? errors.confirm : undefined}
                    autoComplete="new-password"
                    suffix={<EyeToggle show={showConfirm} onToggle={() => setShowConfirm(v => !v)} />}
                  />
                )}

                {/* Remember me (login) */}
                {mode === 'login' && (
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2.5 cursor-pointer group">
                      <div
                        onClick={() => handleChange('remember', !fields.remember)}
                        className="w-4.5 w-[18px] h-[18px] rounded flex items-center justify-center flex-shrink-0 transition-all duration-200 cursor-pointer"
                        style={fields.remember
                          ? { background: 'linear-gradient(135deg,#f97316,#ea580c)', border: '1px solid transparent' }
                          : { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)' }
                        }
                      >
                        {fields.remember && (
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors select-none">
                        Remember me
                      </span>
                    </label>
                    <button type="button" className="text-orange-400 text-sm hover:text-orange-300 transition-colors font-medium">
                      Forgot password?
                    </button>
                  </div>
                )}

                {/* Terms (signup only) */}
                {mode === 'signup' && (
                  <div>
                    <label className="flex items-start gap-2.5 cursor-pointer group">
                      <div
                        onClick={() => handleChange('terms', !fields.terms)}
                        className="mt-0.5 w-[18px] h-[18px] rounded flex items-center justify-center flex-shrink-0 transition-all duration-200 cursor-pointer"
                        style={fields.terms
                          ? { background: 'linear-gradient(135deg,#f97316,#ea580c)', border: '1px solid transparent' }
                          : { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)' }
                        }
                      >
                        {fields.terms && (
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="text-gray-400 text-sm leading-relaxed select-none">
                        I agree to the{' '}
                        <button type="button" className="text-orange-400 hover:text-orange-300 transition-colors font-medium">
                          Terms of Service
                        </button>
                        {' '}and{' '}
                        <button type="button" className="text-orange-400 hover:text-orange-300 transition-colors font-medium">
                          Privacy Policy
                        </button>
                      </span>
                    </label>
                    {touched.has('terms') && errors.terms && (
                      <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {errors.terms}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Server error */}
              {serverError && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl mt-4"
                  style={{ background: 'rgba(244,63,94,0.08)', border: '1px solid rgba(244,63,94,0.25)' }}>
                  <svg className="w-4 h-4 text-red-400 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <p className="text-red-400 text-sm leading-snug">{serverError}</p>
                </div>
              )}

              {/* ── Submit button ── */}
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full mt-6 py-3.5 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    {mode === 'login' ? 'Signing in…' : 'Creating account…'}
                  </>
                ) : (
                  <>
                    {mode === 'login' ? 'Sign In' : 'Create Account'}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </>
                )}
              </button>
            </form>

            {/* Mode switch link */}
            <p className="text-center text-sm text-gray-500 mt-6">
              {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button
                onClick={() => switchMode(mode === 'login' ? 'signup' : 'login')}
                className="text-orange-400 hover:text-orange-300 font-semibold transition-colors"
              >
                {mode === 'login' ? 'Create one free' : 'Sign in'}
              </button>
            </p>

            {/* Back to site */}
            <div className="flex justify-center mt-8">
              <Link
                href="/"
                className="flex items-center gap-1.5 text-gray-600 hover:text-gray-400 text-xs transition-colors"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to GymHub
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
