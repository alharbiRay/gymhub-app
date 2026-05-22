'use client'

import { useState, useMemo } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────
type MuscleGroup = 'all' | 'chest' | 'back' | 'legs' | 'shoulders' | 'arms' | 'core'
type Difficulty  = 'beginner' | 'intermediate' | 'advanced'
type SortOption  = 'popular' | 'az' | 'easiest' | 'hardest' | 'quickest'

interface Exercise {
  id: number
  name: string
  muscleGroup: Exclude<MuscleGroup, 'all'>
  secondaryMuscles: string[]
  difficulty: Difficulty
  equipment: string[]
  sets: number
  reps: string
  durationMin: number
  calories: number
  description: string
  featured?: boolean
  isNew?: boolean
}

// ─── Config ───────────────────────────────────────────────────────────────────
const MUSCLE_CFG = {
  all:       { label: 'All',       videoGrad: 'linear-gradient(145deg,#0f0f1c,#1a1a2e)',           accent: '#6b7280', ring: 'ring-gray-500/30'    },
  chest:     { label: 'Chest',     videoGrad: 'linear-gradient(145deg,#3b0d02,#7c2d12,#c2410c)',   accent: '#f97316', ring: 'ring-orange-500/30'  },
  back:      { label: 'Back',      videoGrad: 'linear-gradient(145deg,#030d1c,#0c2a4a,#1d4ed8)',   accent: '#3b82f6', ring: 'ring-blue-500/30'    },
  legs:      { label: 'Legs',      videoGrad: 'linear-gradient(145deg,#1a0a3d,#3b1c8c,#6d28d9)',   accent: '#8b5cf6', ring: 'ring-violet-500/30'  },
  shoulders: { label: 'Shoulders', videoGrad: 'linear-gradient(145deg,#03161e,#064e6b,#0284c7)',   accent: '#06b6d4', ring: 'ring-cyan-500/30'    },
  arms:      { label: 'Arms',      videoGrad: 'linear-gradient(145deg,#021a0d,#14532d,#15803d)',   accent: '#22c55e', ring: 'ring-green-500/30'   },
  core:      { label: 'Core',      videoGrad: 'linear-gradient(145deg,#1c0a00,#78350f,#b45309)',   accent: '#f59e0b', ring: 'ring-amber-500/30'   },
} satisfies Record<MuscleGroup, { label: string; videoGrad: string; accent: string; ring: string }>

const DIFF_CFG = {
  beginner:     { label: 'Beginner',     cls: 'bg-green-500/15  text-green-400  border-green-500/25',  dot: 'bg-green-400'  },
  intermediate: { label: 'Intermediate', cls: 'bg-orange-500/15 text-orange-400 border-orange-500/25', dot: 'bg-orange-400' },
  advanced:     { label: 'Advanced',     cls: 'bg-red-500/15    text-red-400    border-red-500/25',     dot: 'bg-red-400'    },
}

const EQUIPMENT_OPTIONS = [
  'Bodyweight', 'Barbell', 'Dumbbell', 'Machine',
  'Cable Machine', 'Pull-up Bar', 'Squat Rack', 'Bench',
]

const DIFF_ORDER: Record<Difficulty, number> = { beginner: 0, intermediate: 1, advanced: 2 }

// ─── Exercise data ────────────────────────────────────────────────────────────
const EXERCISES: Exercise[] = [
  { id:1,  name:'Barbell Bench Press',   muscleGroup:'chest',     secondaryMuscles:['Triceps','Front Deltoids'],         difficulty:'intermediate', equipment:['Barbell','Bench'],       sets:4, reps:'6-10',       durationMin:20, calories:180, description:'The cornerstone of chest training. Builds mass and strength across the entire pectoral with heavy bilateral loading.', featured:true },
  { id:2,  name:'Push-Up',              muscleGroup:'chest',     secondaryMuscles:['Triceps','Core'],                   difficulty:'beginner',     equipment:['Bodyweight'],            sets:3, reps:'12-20',      durationMin:10, calories:80,  description:'The gold-standard bodyweight push exercise. Endlessly scalable from incline (easier) to archer push-ups (harder).' },
  { id:3,  name:'Incline Dumbbell Press',muscleGroup:'chest',     secondaryMuscles:['Upper Chest','Triceps'],            difficulty:'intermediate', equipment:['Dumbbell','Bench'],      sets:4, reps:'8-12',       durationMin:18, calories:155, description:'Targets the clavicular head of the pec for a full, sculpted upper chest. Greater range of motion than barbell.', isNew:true },
  { id:4,  name:'Pull-Up',              muscleGroup:'back',      secondaryMuscles:['Biceps','Core','Rear Delts'],        difficulty:'intermediate', equipment:['Pull-up Bar'],           sets:4, reps:'6-10',       durationMin:15, calories:120, description:'The ultimate back-width builder. Hits the lats through a full range of motion and doubles as a grip and bicep developer.', featured:true },
  { id:5,  name:'Barbell Deadlift',     muscleGroup:'back',      secondaryMuscles:['Hamstrings','Glutes','Traps','Core'],difficulty:'advanced',     equipment:['Barbell'],               sets:4, reps:'4-6',        durationMin:25, calories:280, description:'The most powerful compound movement in existence. Develops raw posterior-chain strength from calves to upper traps.' },
  { id:6,  name:'Seated Cable Row',     muscleGroup:'back',      secondaryMuscles:['Biceps','Rear Delts'],               difficulty:'beginner',     equipment:['Cable Machine'],         sets:3, reps:'10-14',      durationMin:14, calories:115, description:'Builds mid-back thickness with constant cable tension. The controlled negative makes it excellent for muscle growth.' },
  { id:7,  name:'Barbell Back Squat',   muscleGroup:'legs',      secondaryMuscles:['Glutes','Core','Lower Back'],        difficulty:'advanced',     equipment:['Barbell','Squat Rack'],  sets:5, reps:'4-8',        durationMin:30, calories:310, description:'The king of all compound lifts. Develops leg mass, athletic power, and full-body strength simultaneously.', featured:true },
  { id:8,  name:'Dumbbell Lunge',       muscleGroup:'legs',      secondaryMuscles:['Glutes','Core'],                    difficulty:'beginner',     equipment:['Dumbbell'],              sets:3, reps:'12 / side',  durationMin:15, calories:148, description:'Hits quads, hamstrings, and glutes unilaterally, correcting imbalances while improving balance and coordination.' },
  { id:9,  name:'Leg Press',            muscleGroup:'legs',      secondaryMuscles:['Hamstrings','Glutes'],               difficulty:'intermediate', equipment:['Machine'],               sets:4, reps:'10-15',      durationMin:18, calories:195, description:'Load the quads and glutes without axial spinal load — ideal as a squat accessory or for those with back issues.', isNew:true },
  { id:10, name:'Overhead Press',       muscleGroup:'shoulders', secondaryMuscles:['Triceps','Upper Traps','Core'],      difficulty:'intermediate', equipment:['Barbell'],               sets:4, reps:'6-10',       durationMin:20, calories:165, description:'The primary overhead strength lift. Trains all three deltoid heads and builds the shoulder girdle for long-term health.' },
  { id:11, name:'Lateral Raises',       muscleGroup:'shoulders', secondaryMuscles:['Side Deltoids'],                    difficulty:'beginner',     equipment:['Dumbbell'],              sets:4, reps:'12-15',      durationMin:12, calories:85,  description:'Isolates the medial deltoid for wider, capped shoulders. Keep strict form — momentum kills the stimulus.', featured:true },
  { id:12, name:'Face Pull',            muscleGroup:'shoulders', secondaryMuscles:['Rear Deltoids','External Rotators'], difficulty:'beginner',     equipment:['Cable Machine'],         sets:3, reps:'15-20',      durationMin:10, calories:68,  description:'Critical for shoulder health and rear-delt thickness. Counteracts internal rotation from pressing and desk work.' },
  { id:13, name:'Barbell Bicep Curl',   muscleGroup:'arms',      secondaryMuscles:['Brachialis','Brachioradialis'],      difficulty:'beginner',     equipment:['Barbell'],               sets:4, reps:'10-12',      durationMin:14, calories:105, description:'The classic mass builder for the biceps. Bilateral loading allows heavier weight than dumbbells for maximum growth stimulus.' },
  { id:14, name:'Hammer Curl',          muscleGroup:'arms',      secondaryMuscles:['Brachioradialis','Brachialis'],      difficulty:'beginner',     equipment:['Dumbbell'],              sets:3, reps:'12-15',      durationMin:12, calories:88,  description:'Neutral-grip curl that targets the brachialis and brachioradialis for thick, complete arm development.', isNew:true },
  { id:15, name:'Tricep Rope Pushdown', muscleGroup:'arms',      secondaryMuscles:['All Three Tricep Heads'],            difficulty:'beginner',     equipment:['Cable Machine'],         sets:4, reps:'12-15',      durationMin:12, calories:92,  description:'The cable rope allows full pronation at the lockout, maximally stretching and contracting all three tricep heads.' },
  { id:16, name:'Plank',               muscleGroup:'core',      secondaryMuscles:['Shoulders','Glutes'],               difficulty:'beginner',     equipment:['Bodyweight'],            sets:3, reps:'30-60 sec', durationMin:8,  calories:48,  description:'The foundational isometric core exercise. Builds anti-extension strength and full-body tension essential for heavy lifts.' },
  { id:17, name:'Cable Crunch',         muscleGroup:'core',      secondaryMuscles:['Hip Flexors'],                      difficulty:'intermediate', equipment:['Cable Machine'],         sets:4, reps:'15-20',      durationMin:12, calories:98,  description:'Provides continuous tension on the rectus abdominis through the full ROM — far more stimulus than floor crunches.', featured:true },
  { id:18, name:'Hanging Leg Raise',    muscleGroup:'core',      secondaryMuscles:['Hip Flexors','Lower Abs','Grip'],    difficulty:'advanced',     equipment:['Pull-up Bar'],           sets:4, reps:'10-15',      durationMin:15, calories:118, description:'Advanced lower-ab and hip-flexor exercise that also builds grip strength. Progress from bent-knee to straight-leg.' },
]

// ─── Shared icons ─────────────────────────────────────────────────────────────
function MuscleIcon({ group }: { group: MuscleGroup }) {
  const cls = 'w-[18px] h-[18px] shrink-0'
  switch (group) {
    case 'all': return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={cls}>
        <path d="M3 3h7v7H3V3zm11 0h7v7h-7V3zM3 14h7v7H3v-7zm11 0h7v7h-7v-7z"/>
      </svg>
    )
    case 'chest': return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={cls}>
        <path d="M3 13C5 8 8 6 12 7c4-1 7 1 9 6"/>
        <path d="M5 17c1.5-3.5 3.5-5.5 7-5.5s5.5 2 7 5.5"/>
      </svg>
    )
    case 'back': return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={cls}>
        <path d="M12 2 3 9v2l9-2.5L21 11V9L12 2z"/>
        <path d="M4 13l8 2.5L20 13v6l-8 3-8-3v-6z" opacity=".65"/>
      </svg>
    )
    case 'legs': return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={cls}>
        <rect x="4"  y="2" width="6" height="15" rx="3"/>
        <rect x="14" y="2" width="6" height="15" rx="3"/>
        <rect x="5"  y="17" width="4" height="5" rx="2" opacity=".6"/>
        <rect x="15" y="17" width="4" height="5" rx="2" opacity=".6"/>
      </svg>
    )
    case 'shoulders': return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={cls}>
        <circle cx="12" cy="4" r="2" fill="currentColor"/>
        <path d="M3 16C5 10 8 7 12 7c4 0 7 3 9 9"/>
      </svg>
    )
    case 'arms': return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={cls}>
        <path d="M6 19 C4 14 5 9 9 7 C13 5 17 7 18 11 L19 13 C19 16 17 18 14 19 L9 20 C7.5 20 6 19.5 6 19z"/>
      </svg>
    )
    case 'core': return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={cls}>
        <rect x="8" y="2" width="8" height="20" rx="2"/>
        <line x1="8" y1="8"    x2="16" y2="8"/>
        <line x1="8" y1="12.5" x2="16" y2="12.5"/>
        <line x1="8" y1="17"   x2="16" y2="17"/>
      </svg>
    )
  }
}

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className ?? 'w-6 h-6'}>
      <path d="M8 5.14v14l11-7-11-7z"/>
    </svg>
  )
}

// ─── VideoPlaceholder ─────────────────────────────────────────────────────────
function VideoPlaceholder({ exercise }: { exercise: Exercise }) {
  const cfg = MUSCLE_CFG[exercise.muscleGroup]
  const diff = DIFF_CFG[exercise.difficulty]

  return (
    <div
      className="relative h-48 overflow-hidden"
      style={{ background: cfg.videoGrad }}
    >
      {/* Dot-grid texture */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.35) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Equipment silhouette — large, centered, very low opacity */}
      <div className="absolute inset-0 flex items-center justify-center" style={{ opacity: 0.09 }}>
        <svg viewBox="0 0 140 60" fill="white" className="w-44 h-auto rotate-[-6deg] scale-125">
          <rect x="0"  y="16" width="16" height="28" rx="6"/>
          <rect x="13" y="10" width="11" height="40" rx="4"/>
          <rect x="24" y="22" width="92" height="16" rx="6"/>
          <rect x="116" y="10" width="11" height="40" rx="4"/>
          <rect x="124" y="16" width="16" height="28" rx="6"/>
        </svg>
      </div>

      {/* Vignette — darkens edges so play button pops */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.55)_100%)]"/>

      {/* Play button */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
          style={{
            background: `${cfg.accent}22`,
            border: `2px solid ${cfg.accent}55`,
            boxShadow: `0 0 24px ${cfg.accent}33`,
          }}
        >
          <PlayIcon className="w-6 h-6 text-white translate-x-0.5 group-hover:text-white" />
        </div>
        <span className="text-white/50 text-[11px] font-medium tracking-wide group-hover:text-white/70 transition-colors duration-200">
          Watch Exercise
        </span>
      </div>

      {/* Bottom-left meta */}
      <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
        <span className="flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white/75 text-[11px] font-medium px-2 py-1 rounded-lg">
          <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3 opacity-70">
            <path d="M8 1a7 7 0 100 14A7 7 0 008 1zm.75 7.75H5.5a.75.75 0 010-1.5h2.5V3.75a.75.75 0 011.5 0V8a.75.75 0 01-.75.75z"/>
          </svg>
          {exercise.durationMin} min
        </span>
        <span className="flex items-center gap-1 bg-black/50 backdrop-blur-sm text-[11px] font-medium px-2 py-1 rounded-lg" style={{ color: cfg.accent }}>
          ~{exercise.calories} kcal
        </span>
      </div>

      {/* Top-left: difficulty badge */}
      <span className={`absolute top-3 left-3 flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border backdrop-blur-sm ${diff.cls}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${diff.dot}`}/>
        {diff.label}
      </span>

      {/* Top-right: NEW or FEATURED badge */}
      {(exercise.isNew || exercise.featured) && (
        <span className={`absolute top-3 right-3 text-[10px] font-black px-2 py-0.5 rounded-full tracking-wider ${
          exercise.isNew
            ? 'bg-violet-500/25 text-violet-300 border border-violet-500/30'
            : 'bg-orange-500/25 text-orange-300 border border-orange-500/30'
        }`}>
          {exercise.isNew ? 'NEW' : '⭐ POPULAR'}
        </span>
      )}
    </div>
  )
}

// ─── ExerciseCard ─────────────────────────────────────────────────────────────
function ExerciseCard({
  exercise,
  saved,
  onToggleSave,
}: {
  exercise: Exercise
  saved: boolean
  onToggleSave: () => void
}) {
  const cfg  = MUSCLE_CFG[exercise.muscleGroup]

  return (
    <article
      className="group relative rounded-2xl overflow-hidden border border-white/[0.06] flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-white/[0.14] hover:shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
      style={{ background: 'linear-gradient(160deg,#0d0d1a,#111120)' }}
    >
      {/* Hover accent glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: `inset 0 0 0 1px ${cfg.accent}30` }}
      />

      <VideoPlaceholder exercise={exercise}/>

      {/* ── Card body ── */}
      <div className="flex flex-col gap-3.5 p-5 flex-1">

        {/* Name + save */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-white font-bold text-[15px] leading-snug">{exercise.name}</h3>
          <button
            onClick={onToggleSave}
            aria-label={saved ? 'Unsave' : 'Save'}
            className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 mt-0.5 ${
              saved
                ? 'text-orange-400 bg-orange-500/15'
                : 'text-gray-600 hover:text-gray-300 bg-white/[0.04] hover:bg-white/[0.08]'
            }`}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/>
            </svg>
          </button>
        </div>

        {/* Muscle group + secondary */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full"
            style={{ background: `${cfg.accent}18`, color: cfg.accent }}
          >
            <MuscleIcon group={exercise.muscleGroup}/>
            {MUSCLE_CFG[exercise.muscleGroup].label}
          </span>
          {exercise.secondaryMuscles.slice(0, 2).map((m) => (
            <span key={m} className="text-[10px] text-gray-500 bg-white/[0.04] px-2 py-0.5 rounded-full border border-white/[0.05]">
              {m}
            </span>
          ))}
        </div>

        {/* Sets × Reps */}
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1.5">
            <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5 text-gray-600">
              <path d="M2 2h3v12H2V2zm4.5 0h3v12h-3V2zm4.5 0h3v12h-3V2z"/>
            </svg>
            <span className="text-gray-300 font-semibold">{exercise.sets}</span>
            <span className="text-gray-600 text-xs">sets</span>
          </div>
          <div className="w-px h-4 bg-white/10"/>
          <div className="flex items-center gap-1.5">
            <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5 text-gray-600">
              <path d="M8 1a7 7 0 100 14A7 7 0 008 1zm.75 7.75H5.5a.75.75 0 010-1.5h2.5V3.75a.75.75 0 011.5 0V8a.75.75 0 01-.75.75z"/>
            </svg>
            <span className="text-gray-300 font-semibold">{exercise.reps}</span>
            <span className="text-gray-600 text-xs">reps</span>
          </div>
        </div>

        {/* Equipment pills */}
        <div className="flex flex-wrap gap-1.5">
          {exercise.equipment.map((e) => (
            <span key={e} className="flex items-center gap-1 text-[11px] text-gray-400 bg-white/[0.05] border border-white/[0.07] px-2 py-0.5 rounded-full">
              <svg viewBox="0 0 12 12" fill="currentColor" className="w-2.5 h-2.5 opacity-60">
                <circle cx="6" cy="6" r="5"/>
              </svg>
              {e}
            </span>
          ))}
        </div>

        {/* Description */}
        <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
          {exercise.description}
        </p>

        {/* CTA */}
        <div className="mt-auto pt-3 border-t border-white/[0.06]">
          <button
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: `linear-gradient(135deg, ${cfg.accent}22, ${cfg.accent}11)`,
              border: `1px solid ${cfg.accent}30`,
              color: cfg.accent,
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget
              el.style.background = `linear-gradient(135deg, ${cfg.accent}35, ${cfg.accent}20)`
              el.style.boxShadow   = `0 8px 24px ${cfg.accent}25`
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget
              el.style.background = `linear-gradient(135deg, ${cfg.accent}22, ${cfg.accent}11)`
              el.style.boxShadow  = 'none'
            }}
          >
            <PlayIcon className="w-4 h-4"/>
            Start Exercise
          </button>
        </div>
      </div>
    </article>
  )
}

// ─── FilterPill ───────────────────────────────────────────────────────────────
function FilterPill({
  label,
  active,
  color,
  onClick,
}: {
  label: string
  active: boolean
  color?: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 text-xs font-semibold px-3.5 py-2 rounded-xl border transition-all duration-150 ${
        active
          ? 'text-white border-transparent'
          : 'text-gray-400 bg-white/[0.04] border-white/[0.08] hover:text-white hover:bg-white/[0.07] hover:border-white/[0.12]'
      }`}
      style={active ? { background: color ? `${color}25` : 'rgba(249,115,22,0.2)', borderColor: color ? `${color}50` : 'rgba(249,115,22,0.4)', color: color ?? '#f97316' } : undefined}
    >
      {label}
    </button>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function WorkoutLibraryClient() {
  const [activeMuscle,   setActiveMuscle]   = useState<MuscleGroup>('all')
  const [difficulties,   setDifficulties]   = useState<Set<Difficulty>>(new Set())
  const [equipment,      setEquipment]      = useState<Set<string>>(new Set())
  const [search,         setSearch]         = useState('')
  const [sort,           setSort]           = useState<SortOption>('popular')
  const [saved,          setSaved]          = useState<Set<number>>(new Set())

  // derived
  const toggleDiff  = (d: Difficulty) => setDifficulties(prev => { const s = new Set(prev); s.has(d) ? s.delete(d) : s.add(d); return s })
  const toggleEquip = (e: string)     => setEquipment(prev    => { const s = new Set(prev); s.has(e) ? s.delete(e) : s.add(e); return s })
  const toggleSave  = (id: number)    => setSaved(prev         => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s })

  const hasFilters = activeMuscle !== 'all' || difficulties.size > 0 || equipment.size > 0 || search.trim() !== ''
  const clearAll   = () => { setActiveMuscle('all'); setDifficulties(new Set()); setEquipment(new Set()); setSearch('') }

  const results = useMemo(() => {
    const q = search.trim().toLowerCase()
    let list = EXERCISES.filter(ex => {
      if (activeMuscle !== 'all' && ex.muscleGroup !== activeMuscle) return false
      if (difficulties.size > 0 && !difficulties.has(ex.difficulty))  return false
      if (equipment.size  > 0  && !ex.equipment.some(e => equipment.has(e))) return false
      if (q && !ex.name.toLowerCase().includes(q) && !ex.secondaryMuscles.some(m => m.toLowerCase().includes(q))) return false
      return true
    })

    switch (sort) {
      case 'az':       list = [...list].sort((a, b) => a.name.localeCompare(b.name)); break
      case 'easiest':  list = [...list].sort((a, b) => DIFF_ORDER[a.difficulty] - DIFF_ORDER[b.difficulty]); break
      case 'hardest':  list = [...list].sort((a, b) => DIFF_ORDER[b.difficulty] - DIFF_ORDER[a.difficulty]); break
      case 'quickest': list = [...list].sort((a, b) => a.durationMin - b.durationMin); break
      default:         list = [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break
    }
    return list
  }, [activeMuscle, difficulties, equipment, search, sort])

  // per-muscle counts for the tab badges
  const muscleCounts = useMemo(() => {
    const counts = {} as Record<MuscleGroup, number>
    const groups: MuscleGroup[] = ['all', 'chest', 'back', 'legs', 'shoulders', 'arms', 'core']
    for (const g of groups) {
      counts[g] = g === 'all' ? EXERCISES.length : EXERCISES.filter(e => e.muscleGroup === g).length
    }
    return counts
  }, [])

  const activeCfg = MUSCLE_CFG[activeMuscle]

  return (
    <div className="pt-16 lg:pt-20">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <div className="relative hero-bg grid-pattern py-12 lg:py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#050508] pointer-events-none"/>
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-violet-500/8 rounded-full blur-[100px] pointer-events-none"/>
        <div className="absolute top-1/2 right-1/3 w-60 h-60 bg-orange-500/8 rounded-full blur-[80px] pointer-events-none"/>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-5">
          <span className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-1.5 text-violet-400 text-sm font-semibold">
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
              <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.69 0 3.254.586 4.5 1.558V4.804zM10.5 15.558A7.967 7.967 0 0115 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0015 4c-1.69 0-3.254.586-4.5 1.558V15.558z"/>
            </svg>
            500+ Expert-Designed Exercises
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
            Workout <span className="gradient-text">Library</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl">
            Filter by muscle group, difficulty, and equipment. Every exercise includes
            video guidance, sets, reps, and calorie data.
          </p>

          {/* Search */}
          <div className="relative w-full max-w-xl mt-1">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search exercises, muscles…"
              className="w-full bg-[#0f0f1c]/90 backdrop-blur-sm border border-white/10 text-white placeholder-gray-500 pl-11 pr-10 py-3.5 rounded-2xl text-sm focus:outline-none focus:border-violet-500/40 focus:bg-[#141428] transition-all duration-200"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors">
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/>
                </svg>
              </button>
            )}
          </div>

          {/* Mini stats */}
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <span><span className="text-white font-bold">18</span> exercises</span>
            <span className="w-px h-4 bg-white/10"/>
            <span><span className="text-white font-bold">6</span> muscle groups</span>
            <span className="w-px h-4 bg-white/10"/>
            <span><span className="text-white font-bold">3</span> difficulty levels</span>
          </div>
        </div>
      </div>

      {/* ── Sticky filter bar ─────────────────────────────────────────────── */}
      <div
        className="sticky z-40 border-b border-white/[0.06]"
        style={{ top: 'calc(var(--navbar-h, 64px))', background: '#080810', backdropFilter: 'blur(20px)' }}
      >
        {/* Row 1: Muscle group tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-3.5">
            {(['all', 'chest', 'back', 'legs', 'shoulders', 'arms', 'core'] as MuscleGroup[]).map(g => {
              const cfg     = MUSCLE_CFG[g]
              const isActive = activeMuscle === g
              return (
                <button
                  key={g}
                  onClick={() => setActiveMuscle(g)}
                  className={`flex items-center gap-2 shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive ? 'text-white' : 'text-gray-400 hover:text-white hover:bg-white/[0.05]'
                  }`}
                  style={isActive ? {
                    background: `linear-gradient(135deg, ${cfg.accent}25, ${cfg.accent}12)`,
                    border: `1px solid ${cfg.accent}45`,
                    boxShadow: `0 0 20px ${cfg.accent}20`,
                  } : { border: '1px solid transparent' }}
                >
                  <span style={{ color: isActive ? cfg.accent : undefined }}>
                    <MuscleIcon group={g}/>
                  </span>
                  {cfg.label}
                  <span
                    className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                    style={{
                      background: isActive ? `${cfg.accent}25` : 'rgba(255,255,255,0.06)',
                      color:      isActive ? cfg.accent : '#6b7280',
                    }}
                  >
                    {muscleCounts[g]}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Row 2: Secondary filters */}
        <div className="border-t border-white/[0.04]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-3 py-2.5 overflow-x-auto no-scrollbar">

            {/* Difficulty toggles */}
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-600 shrink-0">Difficulty</span>
            {(['beginner', 'intermediate', 'advanced'] as Difficulty[]).map(d => (
              <FilterPill
                key={d}
                label={DIFF_CFG[d].label}
                active={difficulties.has(d)}
                color={d === 'beginner' ? '#22c55e' : d === 'intermediate' ? '#f97316' : '#ef4444'}
                onClick={() => toggleDiff(d)}
              />
            ))}

            <div className="w-px h-5 bg-white/10 shrink-0 mx-1"/>

            {/* Equipment toggles */}
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-600 shrink-0">Equipment</span>
            {EQUIPMENT_OPTIONS.map(e => (
              <FilterPill
                key={e}
                label={e}
                active={equipment.has(e)}
                onClick={() => toggleEquip(e)}
              />
            ))}

            <div className="w-px h-5 bg-white/10 shrink-0 mx-1"/>

            {/* Sort */}
            <select
              value={sort}
              onChange={e => setSort(e.target.value as SortOption)}
              className="shrink-0 bg-white/[0.05] border border-white/[0.08] text-gray-300 text-xs font-medium px-3 py-1.5 rounded-xl focus:outline-none focus:border-orange-500/40 cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="az">A → Z</option>
              <option value="easiest">Easiest First</option>
              <option value="hardest">Hardest First</option>
              <option value="quickest">Quickest First</option>
            </select>

            {/* Clear */}
            {hasFilters && (
              <button
                onClick={clearAll}
                className="shrink-0 text-xs font-medium text-orange-400 hover:text-orange-300 transition-colors ml-1"
              >
                Clear all
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Results ───────────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Results meta + active tag chips */}
        <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
          <div className="flex items-center gap-3 flex-wrap">
            <p className="text-gray-400 text-sm">
              <span className="text-white font-semibold">{results.length}</span>{' '}
              exercise{results.length !== 1 ? 's' : ''}
              {activeMuscle !== 'all' && (
                <> in <span style={{ color: activeCfg.accent }} className="font-semibold">{activeCfg.label}</span></>
              )}
            </p>
            {/* Active filter tags */}
            {difficulties.size > 0 && [...difficulties].map(d => (
              <span key={d} className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${DIFF_CFG[d].cls}`}>
                {DIFF_CFG[d].label}
                <button onClick={() => toggleDiff(d)} className="hover:text-white opacity-70 hover:opacity-100">×</button>
              </span>
            ))}
            {equipment.size > 0 && [...equipment].map(e => (
              <span key={e} className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-gray-300">
                {e}
                <button onClick={() => toggleEquip(e)} className="hover:text-white opacity-70 hover:opacity-100">×</button>
              </span>
            ))}
          </div>
        </div>

        {/* Grid */}
        {results.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-5 text-center">
            <div className="w-20 h-20 rounded-full bg-white/[0.04] border border-white/[0.06] flex items-center justify-center">
              <svg className="w-9 h-9 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
              </svg>
            </div>
            <div>
              <h3 className="text-white font-bold text-xl mb-1">No exercises found</h3>
              <p className="text-gray-500 text-sm max-w-xs">Try changing the filters or search term.</p>
            </div>
            <button onClick={clearAll} className="btn-secondary text-white text-sm font-semibold px-6 py-2.5 rounded-xl">
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {results.map(ex => (
              <ExerciseCard
                key={ex.id}
                exercise={ex}
                saved={saved.has(ex.id)}
                onToggleSave={() => toggleSave(ex.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
