'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'

// ─── Static Data ──────────────────────────────────────────────────────────────

const USER = {
  name:     'Alex Johnson',
  initials: 'AJ',
  level:    'Intermediate',
  goal:     'Muscle Gain',
  streak:   7,
  months:   4,
}

const TODAY_WORKOUT = {
  name:     'Push Day',
  focus:    'Chest · Shoulders · Triceps',
  color:    '#f97316',
  duration: '55–65 min',
  exercises: [
    { id: 1, name: 'Barbell Bench Press', sets: 4, reps: '6–8',   rest: '2–3 min' },
    { id: 2, name: 'Incline DB Press',    sets: 3, reps: '8–10',  rest: '90s'     },
    { id: 3, name: 'Cable Chest Fly',     sets: 3, reps: '12–15', rest: '60s'     },
    { id: 4, name: 'Overhead Press',      sets: 3, reps: '6–8',   rest: '2 min'   },
    { id: 5, name: 'Lateral Raises',      sets: 4, reps: '15–20', rest: '45s'     },
    { id: 6, name: 'Tricep Pushdowns',    sets: 3, reps: '12–15', rest: '60s'     },
  ],
}

const RECENT = [
  { id: 1, type: 'Pull Day',    sub: 'Back & Biceps',          date: 'Yesterday',  dur: '52 min', cal: 490, color: '#8b5cf6' },
  { id: 2, type: 'Leg Day',     sub: 'Quads, Hams & Glutes',   date: '2 days ago', dur: '65 min', cal: 610, color: '#22c55e' },
  { id: 3, type: 'Push Day',    sub: 'Chest, Shoulders & Tri', date: '4 days ago', dur: '58 min', cal: 520, color: '#f97316' },
  { id: 4, type: 'HIIT Cardio', sub: 'Intervals & Burpees',    date: '5 days ago', dur: '35 min', cal: 430, color: '#f43f5e' },
]

const CALS = { eaten: 1680, goal: 2200, protein: 112, proteinGoal: 150, carbs: 165, carbsGoal: 250, fat: 52, fatGoal: 70 }
const WATER = { drunk: 5, goal: 8 }

// 8-week history arrays
const WEIGHT_DATA   = [196, 194, 192, 190, 188, 186, 185, 183]
const BENCH_DATA    = [155, 165, 165, 175, 180, 185, 185, 190]
const SQUAT_DATA    = [225, 235, 245, 255, 265, 275, 275, 285]
const WEEK_LABELS   = ['8w', '7w', '6w', '5w', '4w', '3w', '2w', 'Now']

const QUICK_ACTIONS = [
  { label: 'Log Meal',     icon: '🥗', href: '/nutrition', color: '#22c55e', bg: 'rgba(34,197,94,0.1)',   border: 'rgba(34,197,94,0.22)'   },
  { label: 'Find Gym',     icon: '📍', href: '/gym-finder', color: '#3b82f6', bg: 'rgba(59,130,246,0.1)',  border: 'rgba(59,130,246,0.22)'  },
  { label: 'AI Coach',     icon: '🤖', href: '/ai-coach',   color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)', border: 'rgba(139,92,246,0.22)'  },
  { label: 'Supplements',  icon: '💊', href: '/supplements', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.22)'  },
]

// ─── Reusable chart ───────────────────────────────────────────────────────────

function LineChart({
  datasets,
  labels,
  h = 110,
}: {
  datasets: { data: number[]; color: string; label: string }[]
  labels:   string[]
  h?:       number
}) {
  const all  = datasets.flatMap(d => d.data)
  const min  = Math.min(...all)
  const max  = Math.max(...all)
  const span = max - min || 1
  const W = 540, PAD = 10

  const pts = (data: number[]) =>
    data.map((v, i) => ({
      x: PAD + (i / (data.length - 1)) * (W - PAD * 2),
      y: PAD + ((max - v) / span) * (h - PAD * 2),
    }))

  return (
    <svg viewBox={`0 0 ${W} ${h + 30}`} className="w-full" style={{ minWidth: 260 }}>
      <defs>
        {datasets.map(ds => (
          <linearGradient key={ds.label} id={`g-${ds.label}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor={ds.color} stopOpacity="0.28" />
            <stop offset="100%" stopColor={ds.color} stopOpacity="0"   />
          </linearGradient>
        ))}
      </defs>

      {/* Horizontal grid */}
      {[0, 0.33, 0.66, 1].map(t => (
        <line key={t}
          x1={PAD} y1={PAD + t * (h - PAD * 2)}
          x2={W - PAD} y2={PAD + t * (h - PAD * 2)}
          stroke="rgba(255,255,255,0.05)" strokeWidth="1"
        />
      ))}

      {datasets.map(ds => {
        const p    = pts(ds.data)
        const line = p.map((pt, i) => `${i ? 'L' : 'M'}${pt.x},${pt.y}`).join(' ')
        const area = `${line} L${p[p.length - 1].x},${h} L${p[0].x},${h} Z`
        return (
          <g key={ds.label}>
            <path d={area} fill={`url(#g-${ds.label})`} />
            <path d={line} stroke={ds.color} strokeWidth="2.5" fill="none"
              strokeLinecap="round" strokeLinejoin="round" />
            {p.map((pt, i) => (
              <circle key={i} cx={pt.x} cy={pt.y} r="4.5"
                fill="#050508" stroke={ds.color} strokeWidth="2.5" />
            ))}
          </g>
        )
      })}

      {/* X-axis labels */}
      {labels.map((l, i) => {
        const p = pts(datasets[0].data)
        return (
          <text key={i} x={p[i].x} y={h + 20}
            textAnchor="middle" fill="#6b7280" fontSize="10">
            {l}
          </text>
        )
      })}
    </svg>
  )
}

// ─── Calorie ring ─────────────────────────────────────────────────────────────

function CalRing({ eaten, goal }: { eaten: number; goal: number }) {
  const r    = 50
  const circ = 2 * Math.PI * r
  const pct  = Math.min(eaten / goal, 1)
  const dash = pct * circ

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg viewBox="0 0 120 120" className="w-32 h-32 -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none"
          stroke="rgba(255,255,255,0.06)" strokeWidth="14" />
        <circle cx="60" cy="60" r={r} fill="none"
          stroke="#f97316" strokeWidth="14" strokeLinecap="round"
          strokeDasharray={`${dash} ${circ - dash}`}
          style={{ transition: 'stroke-dasharray 1s ease' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center text-center">
        <span className="text-2xl font-black text-white leading-none">{eaten}</span>
        <span className="text-[10px] text-gray-500 leading-tight">of {goal}</span>
        <span className="text-[10px] text-gray-600">kcal</span>
      </div>
    </div>
  )
}

// ─── Macro bar ────────────────────────────────────────────────────────────────

function MacroBar({ label, value, goal, color }: { label: string; value: number; goal: number; color: string }) {
  const pct  = Math.min((value / goal) * 100, 100)
  const left = Math.max(goal - value, 0)
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-xs font-semibold text-gray-400">{label}</span>
        <span className="text-xs font-bold" style={{ color }}>{value}g <span className="text-gray-600 font-normal">/ {goal}g</span></span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <div className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, background: color }} />
      </div>
      <p className="text-[10px] text-gray-600 mt-0.5">{left}g left</p>
    </div>
  )
}

// ─── Stat card ────────────────────────────────────────────────────────────────

function StatCard({ emoji, label, value, sub, color }: {
  emoji: string; label: string; value: string; sub: string; color: string
}) {
  return (
    <div className="rounded-2xl p-5 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-3"
        style={{ background: `${color}15`, border: `1px solid ${color}28` }}>
        {emoji}
      </div>
      <p className="text-2xl font-black text-white leading-none mb-1">{value}</p>
      <p className="text-xs font-semibold text-gray-400">{label}</p>
      <p className="text-[11px] mt-0.5" style={{ color }}>{sub}</p>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function DashboardClient() {
  const [checked,   setChecked]   = useState<Set<number>>(new Set())
  const [greeting,  setGreeting]  = useState('Good morning')
  const [dateStr,   setDateStr]   = useState('')

  useEffect(() => {
    const h  = new Date().getHours()
    const gr = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
    setGreeting(gr)
    setDateStr(new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }))
  }, [])

  function toggle(id: number) {
    setChecked(prev => {
      const n = new Set(prev)
      n.has(id) ? n.delete(id) : n.add(id)
      return n
    })
  }

  const donePct = Math.round((checked.size / TODAY_WORKOUT.exercises.length) * 100)
  const calLeft = CALS.goal - CALS.eaten

  return (
    <>
      {/* ── Welcome section ──────────────────────────────────────────────── */}
      <section className="relative pt-24 pb-8 lg:pt-28 overflow-hidden">
        <div className="absolute inset-0" style={{
          background: `
            radial-gradient(ellipse 70% 80% at 0% 0%,   rgba(249,115,22,0.12) 0%, transparent 55%),
            radial-gradient(ellipse 50% 60% at 100% 50%, rgba(139,92,246,0.10) 0%, transparent 55%),
            #050508`,
        }} />
        <div className="absolute inset-0 grid-pattern opacity-30" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">

            {/* Left: avatar + greeting */}
            <div className="flex items-center gap-5">
              {/* Avatar ring */}
              <div className="relative flex-shrink-0">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-black text-white"
                  style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)', boxShadow: '0 0 0 3px rgba(249,115,22,0.25), 0 8px 32px rgba(249,115,22,0.30)' }}>
                  {USER.initials}
                </div>
                {/* Online dot */}
                <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-[#050508] bg-green-400" />
              </div>

              <div>
                <p className="text-gray-400 text-sm font-medium">{greeting} 👋</p>
                <h1 className="text-2xl lg:text-3xl font-black text-white leading-tight">{USER.name}</h1>
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold"
                    style={{ background: 'rgba(249,115,22,0.12)', color: '#f97316', border: '1px solid rgba(249,115,22,0.25)' }}>
                    🎯 {USER.goal}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold"
                    style={{ background: 'rgba(139,92,246,0.12)', color: '#a78bfa', border: '1px solid rgba(139,92,246,0.25)' }}>
                    ⚡ {USER.level}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold"
                    style={{ background: 'rgba(34,197,94,0.12)', color: '#22c55e', border: '1px solid rgba(34,197,94,0.25)' }}>
                    📅 {USER.months} months
                  </span>
                </div>
              </div>
            </div>

            {/* Right: streak + date */}
            <div className="flex items-center gap-4 sm:flex-col sm:items-end">
              {/* Streak badge */}
              <div className="flex items-center gap-3 px-5 py-3 rounded-2xl"
                style={{ background: 'rgba(249,115,22,0.10)', border: '1px solid rgba(249,115,22,0.28)' }}>
                <span className="text-3xl">🔥</span>
                <div>
                  <p className="text-3xl font-black text-white leading-none">{USER.streak}</p>
                  <p className="text-xs text-orange-400 font-semibold">day streak</p>
                </div>
              </div>
              {dateStr && (
                <p className="text-gray-600 text-xs text-right hidden sm:block">{dateStr}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats row ────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard emoji="🔥" label="Today's Calories"  value={`${CALS.eaten}`}   sub={`${calLeft} kcal remaining`}     color="#f97316" />
          <StatCard emoji="💪" label="Workout Streak"    value={`${USER.streak}d`}  sub="Personal best: 12 days"          color="#f59e0b" />
          <StatCard emoji="📅" label="This Month"        value="18"                 sub="Workouts completed"              color="#22c55e" />
          <StatCard emoji="⚖️" label="Current Weight"   value="183 lbs"            sub="↓ 13 lbs since joining"         color="#3b82f6" />
        </div>
      </section>

      {/* ── Main grid ────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* Left col (2/3) */}
          <div className="lg:col-span-2 space-y-5">

            {/* ── Today's Workout ── */}
            <div className="rounded-2xl overflow-hidden"
              style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}>

              {/* Header */}
              <div className="px-5 pt-5 pb-4 border-b border-white/[0.05]"
                style={{ background: `${TODAY_WORKOUT.color}08` }}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wider"
                        style={{ background: `${TODAY_WORKOUT.color}20`, color: TODAY_WORKOUT.color, border: `1px solid ${TODAY_WORKOUT.color}40` }}>
                        Today
                      </span>
                    </div>
                    <h2 className="text-white text-lg font-black">{TODAY_WORKOUT.name}</h2>
                    <p className="text-gray-500 text-sm mt-0.5">{TODAY_WORKOUT.focus} · {TODAY_WORKOUT.duration}</p>
                  </div>
                  <Link href="/ai-coach"
                    className="flex-shrink-0 px-4 py-2 rounded-xl text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5"
                    style={{ background: `linear-gradient(135deg,${TODAY_WORKOUT.color},#ea580c)` }}>
                    Start
                  </Link>
                </div>

                {/* Progress bar */}
                <div className="mt-4">
                  <div className="flex justify-between mb-1.5">
                    <span className="text-xs text-gray-500">{checked.size} / {TODAY_WORKOUT.exercises.length} exercises done</span>
                    <span className="text-xs font-bold" style={{ color: TODAY_WORKOUT.color }}>{donePct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.07)' }}>
                    <div className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${donePct}%`, background: `linear-gradient(90deg,${TODAY_WORKOUT.color},#ea580c)` }} />
                  </div>
                </div>
              </div>

              {/* Exercise list */}
              <div className="divide-y divide-white/[0.04]">
                {TODAY_WORKOUT.exercises.map(ex => {
                  const done = checked.has(ex.id)
                  return (
                    <button key={ex.id} onClick={() => toggle(ex.id)}
                      className="w-full flex items-center gap-4 px-5 py-3.5 hover:bg-white/[0.02] transition-colors text-left group">
                      {/* Checkbox */}
                      <div className="w-5 h-5 rounded-md border-2 flex-shrink-0 flex items-center justify-center transition-all duration-200"
                        style={done
                          ? { background: `linear-gradient(135deg,${TODAY_WORKOUT.color},#ea580c)`, borderColor: 'transparent' }
                          : { borderColor: 'rgba(255,255,255,0.2)', background: 'transparent' }
                        }>
                        {done && (
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      {/* Name + sets */}
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-semibold transition-colors duration-200 ${done ? 'text-gray-500 line-through' : 'text-white'}`}>
                          {ex.name}
                        </p>
                        <p className="text-xs text-gray-600 mt-0.5">{ex.sets} sets · {ex.reps} reps · {ex.rest} rest</p>
                      </div>
                      {/* Set/rep badge */}
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-lg flex-shrink-0 transition-all duration-200 ${done ? 'opacity-40' : ''}`}
                        style={{ background: `${TODAY_WORKOUT.color}14`, color: TODAY_WORKOUT.color }}>
                        {ex.sets}×{ex.reps}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Footer */}
              {donePct === 100 && (
                <div className="px-5 py-4 border-t border-white/[0.05] flex items-center gap-3"
                  style={{ background: 'rgba(34,197,94,0.06)' }}>
                  <span className="text-green-400 text-xl">🎉</span>
                  <p className="text-green-400 text-sm font-bold">Workout complete! Great work today.</p>
                </div>
              )}
            </div>

            {/* ── Recent Activity ── */}
            <div className="rounded-2xl overflow-hidden"
              style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.05]">
                <h2 className="text-white font-bold">Recent Activity</h2>
                <Link href="/ai-coach" className="text-xs text-orange-400 hover:text-orange-300 transition-colors font-semibold">
                  View all →
                </Link>
              </div>
              <div className="divide-y divide-white/[0.04]">
                {RECENT.map(r => (
                  <div key={r.id} className="flex items-center gap-4 px-5 py-4 hover:bg-white/[0.02] transition-colors">
                    <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center font-bold text-sm"
                      style={{ background: `${r.color}18`, color: r.color }}>
                      💪
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-semibold">{r.type}</p>
                      <p className="text-gray-500 text-xs truncate">{r.sub} · {r.date}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-white text-sm font-bold">{r.cal} <span className="text-gray-600 font-normal text-xs">kcal</span></p>
                      <p className="text-gray-600 text-xs">{r.dur}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right col (1/3) */}
          <div className="space-y-5">

            {/* ── Calorie Summary ── */}
            <div className="rounded-2xl p-5"
              style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-white font-bold text-sm">Today's Nutrition</h2>
                <Link href="/nutrition" className="text-xs text-orange-400 hover:text-orange-300 transition-colors font-semibold">Log food →</Link>
              </div>

              {/* Calorie ring + remaining */}
              <div className="flex items-center gap-5 mb-5">
                <CalRing eaten={CALS.eaten} goal={CALS.goal} />
                <div className="space-y-2">
                  {[
                    { label: 'Eaten',     value: `${CALS.eaten}`, color: '#f97316' },
                    { label: 'Goal',      value: `${CALS.goal}`,  color: '#6b7280' },
                    { label: 'Remaining', value: `${calLeft}`,    color: '#22c55e' },
                  ].map(r => (
                    <div key={r.label} className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: r.color }} />
                      <span className="text-gray-500 text-xs w-16">{r.label}</span>
                      <span className="text-white text-xs font-bold">{r.value} kcal</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Macro bars */}
              <div className="space-y-3 pt-4 border-t border-white/[0.05]">
                <MacroBar label="Protein" value={CALS.protein} goal={CALS.proteinGoal} color="#22c55e" />
                <MacroBar label="Carbs"   value={CALS.carbs}   goal={CALS.carbsGoal}   color="#3b82f6" />
                <MacroBar label="Fat"     value={CALS.fat}     goal={CALS.fatGoal}     color="#a78bfa" />
              </div>
            </div>

            {/* ── Water Intake ── */}
            <div className="rounded-2xl p-5"
              style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-white font-bold text-sm">Hydration</h2>
                <span className="text-xs font-bold text-sky-400">{WATER.drunk} / {WATER.goal} glasses</span>
              </div>
              <div className="flex gap-1.5 mb-2">
                {Array.from({ length: WATER.goal }, (_, i) => (
                  <div key={i} className="flex-1 h-2 rounded-full transition-all duration-300"
                    style={{ background: i < WATER.drunk ? '#38bdf8' : 'rgba(255,255,255,0.07)' }} />
                ))}
              </div>
              <p className="text-xs text-gray-600">{WATER.goal - WATER.drunk} glasses to reach daily goal · {WATER.drunk * 250} ml consumed</p>
            </div>

            {/* ── Quick Actions ── */}
            <div className="rounded-2xl p-5"
              style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <h2 className="text-white font-bold text-sm mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-3">
                {QUICK_ACTIONS.map(a => (
                  <Link key={a.label} href={a.href}
                    className="flex flex-col items-center gap-2.5 py-4 rounded-2xl text-center transition-all duration-200 hover:-translate-y-0.5"
                    style={{ background: a.bg, border: `1px solid ${a.border}` }}>
                    <span className="text-2xl">{a.icon}</span>
                    <span className="text-xs font-bold" style={{ color: a.color }}>{a.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* ── Upcoming ── */}
            <div className="rounded-2xl p-5"
              style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <h2 className="text-white font-bold text-sm mb-4">Upcoming Schedule</h2>
              <div className="space-y-3">
                {[
                  { day: 'Tomorrow',   name: 'Pull Day',   focus: 'Back & Biceps',        color: '#8b5cf6' },
                  { day: 'Wednesday',  name: 'Legs Day',   focus: 'Quads, Hams & Glutes', color: '#22c55e' },
                  { day: 'Thursday',   name: 'Rest Day',   focus: 'Recovery & mobility',  color: '#6b7280' },
                  { day: 'Friday',     name: 'Push Day',   focus: 'Chest, Shoulders & Tri', color: '#f97316' },
                ].map(s => (
                  <div key={s.day} className="flex items-center gap-3">
                    <div className="w-1 h-8 rounded-full flex-shrink-0" style={{ background: s.color }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-xs font-bold">{s.name}</p>
                      <p className="text-gray-600 text-[11px] truncate">{s.focus}</p>
                    </div>
                    <span className="text-[11px] text-gray-600 flex-shrink-0">{s.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Progress charts ───────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* Weight chart */}
          <div className="rounded-2xl p-6"
            style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-white font-bold">Bodyweight</h2>
                <p className="text-gray-500 text-xs mt-0.5">Last 8 weeks · lbs</p>
              </div>
              <div className="text-right">
                <p className="text-white text-2xl font-black">183 <span className="text-sm text-gray-500 font-medium">lbs</span></p>
                <p className="text-green-400 text-xs font-semibold">↓ 13 lbs total</p>
              </div>
            </div>
            <LineChart
              datasets={[{ data: WEIGHT_DATA, color: '#f97316', label: 'weight' }]}
              labels={WEEK_LABELS}
            />
          </div>

          {/* Strength chart */}
          <div className="rounded-2xl p-6"
            style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-white font-bold">Strength Progress</h2>
                <p className="text-gray-500 text-xs mt-0.5">Last 8 weeks · lbs</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-1 rounded-full inline-block" style={{ background: '#22c55e' }} />
                  <span className="text-[11px] text-gray-500">Bench</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-1 rounded-full inline-block" style={{ background: '#8b5cf6' }} />
                  <span className="text-[11px] text-gray-500">Squat</span>
                </div>
              </div>
            </div>

            {/* Latest PRs */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              {[
                { label: 'Bench Press', value: '190 lbs', gain: '+35 lbs', color: '#22c55e' },
                { label: 'Squat',       value: '285 lbs', gain: '+60 lbs', color: '#8b5cf6' },
              ].map(pr => (
                <div key={pr.label} className="rounded-xl p-3"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <p className="text-gray-500 text-[11px] mb-1">{pr.label}</p>
                  <p className="text-white text-lg font-black leading-none">{pr.value}</p>
                  <p className="text-xs font-bold mt-1" style={{ color: pr.color }}>{pr.gain} in 8w</p>
                </div>
              ))}
            </div>

            <LineChart
              datasets={[
                { data: BENCH_DATA, color: '#22c55e', label: 'bench' },
                { data: SQUAT_DATA, color: '#8b5cf6', label: 'squat' },
              ]}
              labels={WEEK_LABELS}
            />
          </div>
        </div>

        {/* ── Achievement badges ── */}
        <div className="mt-5 rounded-2xl p-5"
          style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-bold">Achievements</h2>
            <span className="text-xs text-gray-500">8 / 24 unlocked</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {[
              { emoji: '🔥', label: '7-Day Streak',   unlocked: true,  color: '#f97316' },
              { emoji: '💪', label: 'First PR',        unlocked: true,  color: '#22c55e' },
              { emoji: '📅', label: '30 Workouts',     unlocked: true,  color: '#3b82f6' },
              { emoji: '⚖️', label: 'Lost 10 lbs',    unlocked: true,  color: '#f59e0b' },
              { emoji: '🏆', label: 'Bench 185 lbs',  unlocked: true,  color: '#fbbf24' },
              { emoji: '🥗', label: '7-Day Log',       unlocked: true,  color: '#10b981' },
              { emoji: '💧', label: 'Hydrated Week',   unlocked: true,  color: '#38bdf8' },
              { emoji: '🌅', label: 'Early Bird',      unlocked: true,  color: '#a78bfa' },
              { emoji: '🚀', label: 'Squat 300 lbs',  unlocked: false, color: '#6b7280' },
              { emoji: '🏅', label: '50 Workouts',     unlocked: false, color: '#6b7280' },
              { emoji: '🔱', label: '30-Day Streak',   unlocked: false, color: '#6b7280' },
              { emoji: '⚡', label: 'Power Week',       unlocked: false, color: '#6b7280' },
            ].map(b => (
              <div key={b.label}
                className="flex flex-col items-center gap-2 py-3 rounded-xl transition-all duration-200"
                style={b.unlocked
                  ? { background: `${b.color}12`, border: `1px solid ${b.color}28` }
                  : { background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', opacity: 0.4 }
                }>
                <span className="text-2xl">{b.emoji}</span>
                <span className="text-[10px] text-center leading-tight px-1"
                  style={{ color: b.unlocked ? b.color : '#6b7280' }}>
                  {b.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── My Pages ── */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            { label: 'Workout Library', emoji: '🏋️', href: '/workout-library', color: '#f97316', desc: 'Browse 100+ plans'  },
            { label: 'Nutrition',        emoji: '🥗', href: '/nutrition',       color: '#22c55e', desc: 'Log meals & macros' },
            { label: 'Supplements',      emoji: '💊', href: '/supplements',     color: '#8b5cf6', desc: 'Compare top picks'  },
            { label: 'Gym Finder',       emoji: '📍', href: '/gym-finder',      color: '#3b82f6', desc: 'Find gyms near you' },
            { label: 'AI Coach',         emoji: '🤖', href: '/ai-coach',        color: '#a78bfa', desc: 'Chat & get plans'   },
          ].map(p => (
            <Link key={p.label} href={p.href}
              className="flex flex-col items-start gap-3 p-4 rounded-2xl transition-all duration-200 hover:-translate-y-1"
              style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                style={{ background: `${p.color}15`, border: `1px solid ${p.color}25` }}>
                {p.emoji}
              </div>
              <div>
                <p className="text-white text-sm font-bold">{p.label}</p>
                <p className="text-gray-600 text-[11px] mt-0.5">{p.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
