'use client'

import { useState, useMemo, useRef, useEffect } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snacks'

interface Food {
  id: number
  name: string
  brand: string
  calories: number
  protein: number
  carbs: number
  fat: number
  serving: string
  category: string
  emoji: string
}

interface LogEntry {
  id: number
  food: Food
  quantity: number
  meal: MealType
}

// ─── Config ───────────────────────────────────────────────────────────────────

const GOALS = { calories: 2200, protein: 150, carbs: 250, fat: 70, water: 8 }

const MEAL_CFG: Record<MealType, { label: string; accent: string; bg: string }> = {
  breakfast: { label: 'Breakfast', accent: '#f59e0b', bg: 'rgba(245,158,11,0.1)'  },
  lunch:     { label: 'Lunch',     accent: '#f97316', bg: 'rgba(249,115,22,0.1)'  },
  dinner:    { label: 'Dinner',    accent: '#8b5cf6', bg: 'rgba(139,92,246,0.1)'  },
  snacks:    { label: 'Snacks',    accent: '#10b981', bg: 'rgba(16,185,129,0.1)'  },
}

const MACRO_CFG = {
  protein:  { label: 'Protein',  color: '#22c55e', unit: 'g' },
  carbs:    { label: 'Carbs',    color: '#3b82f6', unit: 'g' },
  fat:      { label: 'Fats',     color: '#a78bfa', unit: 'g' },
  calories: { label: 'Calories', color: '#f97316', unit: 'kcal' },
}

// ─── Food Database ────────────────────────────────────────────────────────────

const FOOD_DB: Food[] = [
  // Proteins
  { id: 1,  name: 'Chicken Breast',    brand: 'Generic',       calories: 165, protein: 31, carbs: 0,  fat: 4,  serving: '100g',            category: 'protein', emoji: '🍗' },
  { id: 2,  name: 'Salmon Fillet',     brand: 'Generic',       calories: 208, protein: 20, carbs: 0,  fat: 13, serving: '100g',            category: 'protein', emoji: '🐟' },
  { id: 3,  name: 'Whole Eggs',        brand: 'Generic',       calories: 143, protein: 13, carbs: 1,  fat: 10, serving: '2 large eggs',    category: 'protein', emoji: '🥚' },
  { id: 4,  name: 'Greek Yogurt',      brand: 'Chobani',       calories: 100, protein: 17, carbs: 7,  fat: 0,  serving: '170g container',  category: 'protein', emoji: '🥛' },
  { id: 5,  name: 'Canned Tuna',       brand: 'StarKist',      calories: 100, protein: 22, carbs: 0,  fat: 1,  serving: '1 can (85g)',     category: 'protein', emoji: '🐠' },
  { id: 6,  name: 'Ground Beef 90%',   brand: 'Generic',       calories: 195, protein: 26, carbs: 0,  fat: 10, serving: '100g',            category: 'protein', emoji: '🥩' },
  { id: 7,  name: 'Cottage Cheese',    brand: 'Daisy',         calories: 110, protein: 14, carbs: 6,  fat: 3,  serving: '½ cup (113g)',    category: 'protein', emoji: '🧀' },
  { id: 8,  name: 'Turkey Breast',     brand: 'Generic',       calories: 135, protein: 30, carbs: 0,  fat: 1,  serving: '100g',            category: 'protein', emoji: '🦃' },
  { id: 9,  name: 'Whey Protein',      brand: 'Gold Standard', calories: 120, protein: 24, carbs: 3,  fat: 2,  serving: '1 scoop (30g)',   category: 'protein', emoji: '💪' },
  { id: 10, name: 'Edamame',           brand: 'Generic',       calories: 188, protein: 17, carbs: 14, fat: 8,  serving: '1 cup (155g)',    category: 'protein', emoji: '🫘' },
  // Carbs
  { id: 11, name: 'White Rice',        brand: 'Generic',       calories: 206, protein: 4,  carbs: 45, fat: 0,  serving: '1 cup cooked',    category: 'carbs',   emoji: '🍚' },
  { id: 12, name: 'Rolled Oats',       brand: 'Quaker',        calories: 150, protein: 5,  carbs: 27, fat: 3,  serving: '½ cup dry',       category: 'carbs',   emoji: '🌾' },
  { id: 13, name: 'Sweet Potato',      brand: 'Generic',       calories: 103, protein: 2,  carbs: 24, fat: 0,  serving: '1 medium',        category: 'carbs',   emoji: '🍠' },
  { id: 14, name: 'Banana',            brand: 'Generic',       calories: 105, protein: 1,  carbs: 27, fat: 0,  serving: '1 medium',        category: 'carbs',   emoji: '🍌' },
  { id: 15, name: 'Whole Wheat Bread', brand: "Dave's Killer", calories: 120, protein: 5,  carbs: 22, fat: 2,  serving: '2 slices',        category: 'carbs',   emoji: '🍞' },
  { id: 16, name: 'Brown Rice',        brand: 'Generic',       calories: 218, protein: 5,  carbs: 46, fat: 2,  serving: '1 cup cooked',    category: 'carbs',   emoji: '🍙' },
  { id: 17, name: 'Pasta',             brand: 'Barilla',       calories: 220, protein: 8,  carbs: 43, fat: 1,  serving: '1 cup cooked',    category: 'carbs',   emoji: '🍝' },
  { id: 18, name: 'Apple',             brand: 'Generic',       calories: 95,  protein: 0,  carbs: 25, fat: 0,  serving: '1 medium',        category: 'carbs',   emoji: '🍎' },
  { id: 19, name: 'Blueberries',       brand: 'Generic',       calories: 84,  protein: 1,  carbs: 21, fat: 0,  serving: '1 cup',           category: 'carbs',   emoji: '🫐' },
  { id: 20, name: 'Quinoa',            brand: 'Generic',       calories: 222, protein: 8,  carbs: 39, fat: 4,  serving: '1 cup cooked',    category: 'carbs',   emoji: '🌱' },
  // Fats
  { id: 21, name: 'Avocado',           brand: 'Generic',       calories: 234, protein: 3,  carbs: 12, fat: 21, serving: '1 medium',        category: 'fats',    emoji: '🥑' },
  { id: 22, name: 'Almonds',           brand: 'Generic',       calories: 164, protein: 6,  carbs: 6,  fat: 14, serving: '1 oz (28g)',      category: 'fats',    emoji: '🌰' },
  { id: 23, name: 'Peanut Butter',     brand: 'Jif',           calories: 190, protein: 7,  carbs: 7,  fat: 16, serving: '2 tbsp',          category: 'fats',    emoji: '🥜' },
  { id: 24, name: 'Olive Oil',         brand: 'Generic',       calories: 119, protein: 0,  carbs: 0,  fat: 14, serving: '1 tbsp',          category: 'fats',    emoji: '🫒' },
  { id: 25, name: 'Cheddar Cheese',    brand: 'Generic',       calories: 113, protein: 7,  carbs: 0,  fat: 9,  serving: '1 oz',            category: 'fats',    emoji: '🧀' },
  { id: 26, name: 'Walnuts',           brand: 'Generic',       calories: 185, protein: 4,  carbs: 4,  fat: 18, serving: '1 oz (28g)',      category: 'fats',    emoji: '🥜' },
  // Veggies
  { id: 27, name: 'Broccoli',          brand: 'Generic',       calories: 55,  protein: 4,  carbs: 11, fat: 1,  serving: '1 cup',           category: 'veggies', emoji: '🥦' },
  { id: 28, name: 'Spinach',           brand: 'Generic',       calories: 7,   protein: 1,  carbs: 1,  fat: 0,  serving: '1 cup',           category: 'veggies', emoji: '🥬' },
  { id: 29, name: 'Baby Carrots',      brand: 'Generic',       calories: 35,  protein: 1,  carbs: 8,  fat: 0,  serving: '3 oz',            category: 'veggies', emoji: '🥕' },
  { id: 30, name: 'Cherry Tomatoes',   brand: 'Generic',       calories: 27,  protein: 1,  carbs: 6,  fat: 0,  serving: '1 cup',           category: 'veggies', emoji: '🍅' },
  // Snacks & Drinks
  { id: 31, name: 'Quest Protein Bar', brand: 'Quest',         calories: 190, protein: 21, carbs: 22, fat: 7,  serving: '1 bar (60g)',     category: 'snacks',  emoji: '🍫' },
  { id: 32, name: 'Rice Cakes',        brand: 'Quaker',        calories: 70,  protein: 1,  carbs: 15, fat: 0,  serving: '2 cakes',         category: 'snacks',  emoji: '⭕' },
  { id: 33, name: 'Whole Milk',        brand: 'Generic',       calories: 149, protein: 8,  carbs: 12, fat: 8,  serving: '1 cup (244ml)',   category: 'drinks',  emoji: '🥛' },
  { id: 34, name: 'Orange Juice',      brand: 'Tropicana',     calories: 112, protein: 2,  carbs: 26, fat: 0,  serving: '1 cup',           category: 'drinks',  emoji: '🍊' },
  { id: 35, name: 'Black Coffee',      brand: 'Generic',       calories: 2,   protein: 0,  carbs: 0,  fat: 0,  serving: '8 oz',            category: 'drinks',  emoji: '☕' },
  { id: 36, name: 'Protein Smoothie',  brand: 'Homemade',      calories: 310, protein: 28, carbs: 42, fat: 4,  serving: '1 smoothie',      category: 'drinks',  emoji: '🥤' },
]

// Pre-populated sample entries so the page looks alive
const INITIAL_LOG: LogEntry[] = [
  { id: 1, food: FOOD_DB[11], quantity: 1,   meal: 'breakfast' }, // Rolled Oats
  { id: 2, food: FOOD_DB[3],  quantity: 1,   meal: 'breakfast' }, // Greek Yogurt
  { id: 3, food: FOOD_DB[13], quantity: 1,   meal: 'breakfast' }, // Banana
  { id: 4, food: FOOD_DB[0],  quantity: 1.5, meal: 'lunch'     }, // Chicken Breast
  { id: 5, food: FOOD_DB[10], quantity: 1,   meal: 'lunch'     }, // White Rice
  { id: 6, food: FOOD_DB[26], quantity: 1,   meal: 'lunch'     }, // Broccoli
  { id: 7, food: FOOD_DB[30], quantity: 1,   meal: 'snacks'    }, // Quest Protein Bar
  { id: 8, food: FOOD_DB[8],  quantity: 1,   meal: 'snacks'    }, // Whey Protein
]

// ─── Sub-components ───────────────────────────────────────────────────────────

function MacroProgressBar({
  label, value, goal, color, unit,
}: {
  label: string; value: number; goal: number; color: string; unit: string
}) {
  const pct     = Math.min((value / goal) * 100, 100)
  const remaining = Math.max(goal - Math.round(value), 0)
  const over    = Math.round(value) > goal

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-semibold text-white">{label}</span>
        <div className="flex items-baseline gap-1.5">
          <span className="text-sm font-black" style={{ color }}>
            {Math.round(value)}
          </span>
          <span className="text-xs text-gray-600">/ {goal} {unit}</span>
        </div>
      </div>
      <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${pct}%`,
            background: over
              ? `linear-gradient(90deg, ${color}, #f43f5e)`
              : color,
          }}
        />
      </div>
      <p className="text-[11px] mt-1" style={{ color: over ? '#f43f5e' : '#6b7280' }}>
        {over ? `${Math.round(value) - goal} ${unit} over goal` : `${remaining} ${unit} remaining`}
      </p>
    </div>
  )
}

function WaterGlass({ filled, onClick }: { filled: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="transition-all duration-200 hover:scale-110 active:scale-95"
      title={filled ? 'Remove glass' : 'Add glass'}
    >
      <svg viewBox="0 0 32 40" className="w-7 h-9">
        {/* Glass outline */}
        <path
          d="M6 4 L8 36 Q8 38 10 38 L22 38 Q24 38 24 36 L26 4 Z"
          fill={filled ? 'rgba(56,189,248,0.2)' : 'rgba(255,255,255,0.04)'}
          stroke={filled ? '#38bdf8' : 'rgba(255,255,255,0.12)'}
          strokeWidth="1.5"
          style={{ transition: 'all 0.3s ease' }}
        />
        {/* Water fill */}
        {filled && (
          <>
            <path
              d="M8.5 20 L9.8 36 Q9.8 37 11 37 L21 37 Q22.2 37 22.2 36 L23.5 20 Z"
              fill="rgba(56,189,248,0.55)"
            />
            {/* Shine */}
            <line x1="11" y1="23" x2="11" y2="32" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeLinecap="round" />
          </>
        )}
      </svg>
    </button>
  )
}

function MacroRing({ protein, carbs, fat }: { protein: number; carbs: number; fat: number }) {
  const total = protein * 4 + carbs * 4 + fat * 9
  if (total === 0) {
    return (
      <div className="flex items-center justify-center w-36 h-36">
        <div className="w-24 h-24 rounded-full border-8 border-white/[0.06] flex items-center justify-center">
          <span className="text-gray-600 text-xs text-center leading-tight">No<br/>data</span>
        </div>
      </div>
    )
  }

  const r = 44
  const stroke = 14
  const cx = 60
  const cy = 60
  const circumference = 2 * Math.PI * r

  const proteinCals = protein * 4
  const carbsCals   = carbs   * 4
  const fatCals     = fat     * 9

  const proteinArc = (proteinCals / total) * circumference
  const carbsArc   = (carbsCals   / total) * circumference
  const fatArc     = (fatCals     / total) * circumference

  const startOffset  = circumference * 0.25
  const proteinStart = circumference - startOffset
  const carbsStart   = proteinStart - proteinArc
  const fatStart     = carbsStart   - carbsArc

  return (
    <div className="relative">
      <svg viewBox="0 0 120 120" className="w-36 h-36 -rotate-90">
        {/* Track */}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={stroke} />
        {/* Protein */}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#22c55e" strokeWidth={stroke}
          strokeDasharray={`${proteinArc} ${circumference - proteinArc}`}
          strokeDashoffset={proteinStart}
          strokeLinecap="butt"
          style={{ transition: 'stroke-dasharray 0.6s ease' }}
        />
        {/* Carbs */}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#3b82f6" strokeWidth={stroke}
          strokeDasharray={`${carbsArc} ${circumference - carbsArc}`}
          strokeDashoffset={carbsStart}
          strokeLinecap="butt"
          style={{ transition: 'stroke-dasharray 0.6s ease' }}
        />
        {/* Fat */}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#a78bfa" strokeWidth={stroke}
          strokeDasharray={`${fatArc} ${circumference - fatArc}`}
          strokeDashoffset={fatStart}
          strokeLinecap="butt"
          style={{ transition: 'stroke-dasharray 0.6s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-white text-lg font-black">{Math.round(total)}</span>
        <span className="text-gray-500 text-[10px]">kcal</span>
      </div>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function NutritionClient() {
  const [log,           setLog]          = useState<LogEntry[]>(INITIAL_LOG)
  const [water,         setWater]        = useState(3)
  const [activeMeal,    setActiveMeal]   = useState<MealType>('breakfast')
  const [search,        setSearch]       = useState('')
  const [showPanel,     setShowPanel]    = useState(false)
  const [selectedFood,  setSelectedFood] = useState<Food | null>(null)
  const [quantity,      setQuantity]     = useState(1)
  const nextId = useRef(100)
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (showPanel) searchRef.current?.focus()
  }, [showPanel])

  // Close search panel on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setShowPanel(false); setSearch(''); setSelectedFood(null) }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  // ── Derived state ──

  const totals = useMemo(() => log.reduce(
    (acc, e) => ({
      calories: acc.calories + e.food.calories * e.quantity,
      protein:  acc.protein  + e.food.protein  * e.quantity,
      carbs:    acc.carbs    + e.food.carbs     * e.quantity,
      fat:      acc.fat      + e.food.fat       * e.quantity,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  ), [log])

  const mealLog = useMemo(() => {
    const map: Record<MealType, LogEntry[]> = { breakfast: [], lunch: [], dinner: [], snacks: [] }
    for (const e of log) map[e.meal].push(e)
    return map
  }, [log])

  const mealTotals = useMemo(() => {
    const calc = (entries: LogEntry[]) => entries.reduce(
      (acc, e) => ({ cal: acc.cal + e.food.calories * e.quantity, items: acc.items + 1 }),
      { cal: 0, items: 0 },
    )
    return {
      breakfast: calc(mealLog.breakfast),
      lunch:     calc(mealLog.lunch),
      dinner:    calc(mealLog.dinner),
      snacks:    calc(mealLog.snacks),
    }
  }, [mealLog])

  const searchResults = useMemo(() => {
    if (!search.trim()) return FOOD_DB.slice(0, 8)
    const q = search.toLowerCase()
    return FOOD_DB.filter(f =>
      f.name.toLowerCase().includes(q) ||
      f.brand.toLowerCase().includes(q) ||
      f.category.toLowerCase().includes(q)
    ).slice(0, 8)
  }, [search])

  // ── Actions ──

  function addFood() {
    if (!selectedFood) return
    setLog(prev => [...prev, { id: nextId.current++, food: selectedFood, quantity, meal: activeMeal }])
    setSelectedFood(null)
    setSearch('')
    setQuantity(1)
    setShowPanel(false)
  }

  function removeEntry(id: number) {
    setLog(prev => prev.filter(e => e.id !== id))
  }

  function toggleWater(idx: number) {
    setWater(idx < water ? idx : idx + 1)
  }

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
  const caloriePct = Math.min((totals.calories / GOALS.calories) * 100, 100)

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative pt-24 pb-10 lg:pt-32 lg:pb-14 overflow-hidden">
        <div className="absolute inset-0" style={{
          background: `
            radial-gradient(ellipse 70% 60% at 10% 50%, rgba(34,197,94,0.10) 0%, transparent 60%),
            radial-gradient(ellipse 60% 70% at 90% 10%, rgba(59,130,246,0.10) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 55% 85%, rgba(167,139,250,0.08) 0%, transparent 60%),
            #050508
          `,
        }} />
        <div className="absolute inset-0 grid-pattern opacity-40" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
                style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.25)' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-dot" />
                <span className="text-green-400 text-xs font-semibold tracking-widest uppercase">Today — {today}</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-3">
                Nutrition &{' '}
                <span className="gradient-text">Meal</span>
                <br />Tracker
              </h1>
              <p className="text-gray-400 text-lg max-w-xl">
                Log your meals, hit your macros, and stay hydrated. Your daily fuel at a glance.
              </p>
            </div>

            {/* Calorie ring summary */}
            <div className="flex items-center gap-8 lg:gap-10 flex-shrink-0">
              <div className="flex flex-col items-center">
                <MacroRing protein={totals.protein} carbs={totals.carbs} fat={totals.fat} />
                <p className="text-xs text-gray-500 mt-2">Macro split</p>
              </div>
              <div className="space-y-3">
                {[
                  { dot: '#22c55e', label: 'Protein', value: Math.round(totals.protein), unit: 'g' },
                  { dot: '#3b82f6', label: 'Carbs',   value: Math.round(totals.carbs),   unit: 'g' },
                  { dot: '#a78bfa', label: 'Fats',    value: Math.round(totals.fat),     unit: 'g' },
                ].map(m => (
                  <div key={m.label} className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: m.dot }} />
                    <span className="text-sm text-gray-400 w-14">{m.label}</span>
                    <span className="text-sm font-bold text-white">{m.value}{m.unit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Macro summary cards ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-2 mb-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {([
            { key: 'calories', icon: '🔥', value: Math.round(totals.calories), goal: GOALS.calories, unit: 'kcal', color: '#f97316', gradient: 'linear-gradient(135deg,#f97316,#ea580c)' },
            { key: 'protein',  icon: '💪', value: Math.round(totals.protein),  goal: GOALS.protein,  unit: 'g',    color: '#22c55e', gradient: 'linear-gradient(135deg,#22c55e,#16a34a)' },
            { key: 'carbs',    icon: '⚡', value: Math.round(totals.carbs),    goal: GOALS.carbs,    unit: 'g',    color: '#3b82f6', gradient: 'linear-gradient(135deg,#3b82f6,#2563eb)' },
            { key: 'fat',      icon: '🥑', value: Math.round(totals.fat),      goal: GOALS.fat,      unit: 'g',    color: '#a78bfa', gradient: 'linear-gradient(135deg,#a78bfa,#8b5cf6)' },
          ] as const).map(card => {
            const pct = Math.min((card.value / card.goal) * 100, 100)
            const over = card.value > card.goal
            return (
              <div
                key={card.key}
                className="rounded-2xl p-5 relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                    style={{ background: `${card.color}18`, border: `1px solid ${card.color}30` }}>
                    {card.icon}
                  </div>
                  {over && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-500/15 text-red-400 border border-red-500/25">
                      Over
                    </span>
                  )}
                </div>
                <p className="text-2xl font-black text-white mb-0.5">
                  {card.value}
                  <span className="text-sm font-medium text-gray-500 ml-1">{card.unit}</span>
                </p>
                <p className="text-xs text-gray-500 mb-3">of {card.goal} {card.unit} goal</p>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${pct}%`, background: over ? 'linear-gradient(90deg,#f43f5e,#dc2626)' : card.gradient }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* ── Main grid ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ── Left: Food Log ── */}
        <div className="lg:col-span-2 space-y-5">

          {/* Add food button */}
          <button
            onClick={() => { setShowPanel(true); setSearch('') }}
            className="w-full flex items-center gap-3 px-5 py-4 rounded-2xl text-left transition-all duration-200 hover:-translate-y-0.5"
            style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)', boxShadow: '0 8px 32px rgba(249,115,22,0.3)' }}
          >
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <div>
              <p className="text-white font-bold text-sm">Add Food</p>
              <p className="text-orange-200 text-xs">Search our database of 36+ foods</p>
            </div>
            <svg className="w-5 h-5 text-white/60 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          {/* Meal tabs */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {(Object.entries(MEAL_CFG) as [MealType, typeof MEAL_CFG[MealType]][]).map(([key, cfg]) => {
              const active  = key === activeMeal
              const totCal  = Math.round(mealTotals[key].cal)
              const items   = mealTotals[key].items
              return (
                <button
                  key={key}
                  onClick={() => setActiveMeal(key)}
                  className="flex-shrink-0 flex flex-col items-start px-4 py-3 rounded-2xl text-left transition-all duration-200"
                  style={active
                    ? { background: cfg.bg, border: `1px solid ${cfg.accent}50`, boxShadow: `0 0 20px ${cfg.accent}20` }
                    : { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }
                  }
                >
                  <span className="text-sm font-bold" style={{ color: active ? cfg.accent : '#9ca3af' }}>
                    {cfg.label}
                  </span>
                  <span className="text-xs text-gray-500 mt-0.5">
                    {items > 0 ? `${totCal} kcal · ${items} item${items !== 1 ? 's' : ''}` : 'Empty'}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Meal entries */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            {/* Meal header */}
            <div
              className="flex items-center justify-between px-5 py-4 border-b border-white/[0.05]"
              style={{ background: `${MEAL_CFG[activeMeal].accent}08` }}
            >
              <div>
                <h3 className="font-bold text-white">{MEAL_CFG[activeMeal].label}</h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  {mealLog[activeMeal].length} item{mealLog[activeMeal].length !== 1 ? 's' : ''} · {Math.round(mealTotals[activeMeal].cal)} kcal
                </p>
              </div>
              <button
                onClick={() => { setActiveMeal(activeMeal); setShowPanel(true) }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors"
                style={{ background: `${MEAL_CFG[activeMeal].accent}20`, color: MEAL_CFG[activeMeal].accent, border: `1px solid ${MEAL_CFG[activeMeal].accent}40` }}
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                </svg>
                Add
              </button>
            </div>

            {/* Entries */}
            {mealLog[activeMeal].length === 0 ? (
              <div className="flex flex-col items-center justify-center py-14 text-center px-6">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4"
                  style={{ background: `${MEAL_CFG[activeMeal].accent}12` }}
                >
                  🍽️
                </div>
                <p className="text-gray-400 text-sm font-medium mb-1">No foods logged for {MEAL_CFG[activeMeal].label}</p>
                <p className="text-gray-600 text-xs">Click "Add" to log your meal</p>
              </div>
            ) : (
              <div className="divide-y divide-white/[0.04]">
                {mealLog[activeMeal].map(entry => {
                  const cal = Math.round(entry.food.calories * entry.quantity)
                  const pro = Math.round(entry.food.protein  * entry.quantity)
                  const crb = Math.round(entry.food.carbs    * entry.quantity)
                  const fat = Math.round(entry.food.fat      * entry.quantity)

                  return (
                    <div key={entry.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-white/[0.02] transition-colors group">
                      {/* Emoji */}
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                        style={{ background: 'rgba(255,255,255,0.05)' }}
                      >
                        {entry.food.emoji}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-white text-sm font-semibold truncate">{entry.food.name}</p>
                          {entry.quantity !== 1 && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/[0.07] text-gray-400 flex-shrink-0">
                              ×{entry.quantity}
                            </span>
                          )}
                        </div>
                        <p className="text-gray-500 text-xs">{entry.food.serving}</p>
                        {/* Mini macro pills */}
                        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded" style={{ background: 'rgba(34,197,94,0.12)', color: '#22c55e' }}>{pro}g P</span>
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded" style={{ background: 'rgba(59,130,246,0.12)', color: '#60a5fa' }}>{crb}g C</span>
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded" style={{ background: 'rgba(167,139,250,0.12)', color: '#c4b5fd' }}>{fat}g F</span>
                        </div>
                      </div>

                      {/* Calories */}
                      <div className="text-right flex-shrink-0 mr-2">
                        <p className="text-white font-black text-base">{cal}</p>
                        <p className="text-gray-500 text-[10px]">kcal</p>
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => removeEntry(entry.id)}
                        className="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-lg flex items-center justify-center text-gray-600 hover:text-red-400 hover:bg-red-500/10 transition-all flex-shrink-0"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  )
                })}

                {/* Meal total row */}
                <div
                  className="flex items-center justify-between px-5 py-3 border-t border-white/[0.05]"
                  style={{ background: `${MEAL_CFG[activeMeal].accent}06` }}
                >
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    {MEAL_CFG[activeMeal].label} Total
                  </span>
                  <span className="text-sm font-black" style={{ color: MEAL_CFG[activeMeal].accent }}>
                    {Math.round(mealTotals[activeMeal].cal)} kcal
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Right: Goals + Water ── */}
        <div className="space-y-5">

          {/* Daily Goals */}
          <div
            className="rounded-2xl p-5"
            style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.2)' }}>
                <svg className="w-4 h-4 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-bold text-sm">Daily Goals</h3>
                <p className="text-gray-500 text-xs">Track your progress</p>
              </div>
            </div>

            {/* Overall calorie bar */}
            <div className="mb-5 pb-5 border-b border-white/[0.06]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-white flex items-center gap-1.5">
                  🔥 Calories
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-sm font-black text-orange-400">{Math.round(totals.calories)}</span>
                  <span className="text-xs text-gray-600">/ {GOALS.calories} kcal</span>
                </div>
              </div>
              <div className="h-3 rounded-full overflow-hidden relative" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <div
                  className="h-full rounded-full transition-all duration-700 relative overflow-hidden"
                  style={{
                    width: `${caloriePct}%`,
                    background: totals.calories > GOALS.calories
                      ? 'linear-gradient(90deg,#f43f5e,#dc2626)'
                      : 'linear-gradient(90deg,#f97316,#ea580c)',
                  }}
                >
                  <div className="absolute inset-0 shimmer" style={{ background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.15),transparent)' }} />
                </div>
              </div>
              <div className="flex justify-between mt-1.5">
                <span className="text-[11px] text-gray-600">
                  {Math.round(totals.calories)} eaten
                </span>
                <span className="text-[11px]" style={{ color: totals.calories > GOALS.calories ? '#f43f5e' : '#6b7280' }}>
                  {totals.calories > GOALS.calories
                    ? `${Math.round(totals.calories - GOALS.calories)} over`
                    : `${Math.round(GOALS.calories - totals.calories)} left`
                  }
                </span>
              </div>
            </div>

            {/* Macro bars */}
            <div className="space-y-4">
              <MacroProgressBar label="💪 Protein"  value={totals.protein}  goal={GOALS.protein}  color="#22c55e" unit="g" />
              <MacroProgressBar label="⚡ Carbs"    value={totals.carbs}    goal={GOALS.carbs}    color="#3b82f6" unit="g" />
              <MacroProgressBar label="🥑 Fats"     value={totals.fat}      goal={GOALS.fat}      color="#a78bfa" unit="g" />
            </div>
          </div>

          {/* Water Tracker */}
          <div
            className="rounded-2xl p-5"
            style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(56,189,248,0.12)', border: '1px solid rgba(56,189,248,0.2)' }}>
                <svg className="w-4 h-4 text-sky-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 3.293a1 1 0 011.414 0L10 6.586l3.293-3.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414zM5 10a5 5 0 1110 0 5 5 0 01-10 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-bold text-sm">Water Intake</h3>
                <p className="text-gray-500 text-xs">Daily hydration goal</p>
              </div>
            </div>

            {/* Water counter */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-3xl font-black text-sky-400">{water}</span>
                <span className="text-gray-500 text-sm ml-1">/ {GOALS.water} glasses</span>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">
                  {water >= GOALS.water ? '🎉 Goal reached!' : `${GOALS.water - water} more to go`}
                </p>
                <p className="text-[10px] text-gray-600 mt-0.5">{water * 250} ml consumed</p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="h-1.5 rounded-full overflow-hidden mb-4" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min((water / GOALS.water) * 100, 100)}%`,
                  background: 'linear-gradient(90deg,#38bdf8,#0ea5e9)',
                }}
              />
            </div>

            {/* Glass icons */}
            <div className="flex items-end justify-between gap-1">
              {Array.from({ length: GOALS.water }, (_, i) => (
                <WaterGlass key={i} filled={i < water} onClick={() => toggleWater(i)} />
              ))}
            </div>

            {/* Quick add / remove */}
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setWater(w => Math.max(0, w - 1))}
                disabled={water === 0}
                className="flex-1 py-2 rounded-xl text-xs font-semibold text-gray-400 transition-all duration-200 disabled:opacity-30"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                − Remove
              </button>
              <button
                onClick={() => setWater(w => Math.min(GOALS.water, w + 1))}
                disabled={water === GOALS.water}
                className="flex-1 py-2 rounded-xl text-xs font-bold text-sky-400 transition-all duration-200 disabled:opacity-30"
                style={{ background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.25)' }}
              >
                + Add Glass
              </button>
            </div>
          </div>

          {/* Calorie burn estimate */}
          <div
            className="rounded-2xl p-5"
            style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <h3 className="text-white font-bold text-sm mb-4">Nutrition Summary</h3>
            <div className="space-y-2.5">
              {[
                { label: 'Total Meals Logged', value: `${log.length} items`    },
                { label: 'Calories Consumed',  value: `${Math.round(totals.calories)} kcal` },
                { label: 'Remaining Calories', value: `${Math.max(0, GOALS.calories - Math.round(totals.calories))} kcal` },
                { label: 'Protein Intake',     value: `${Math.round(totals.protein)}g of ${GOALS.protein}g` },
                { label: 'Water Consumed',     value: `${water * 250} ml` },
              ].map(row => (
                <div key={row.label} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
                  <span className="text-gray-500 text-xs">{row.label}</span>
                  <span className="text-white text-xs font-semibold">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Add Food Panel ── */}
      {showPanel && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end sm:items-center sm:justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0"
            style={{ background: 'rgba(5,5,8,0.85)', backdropFilter: 'blur(12px)' }}
            onClick={() => { setShowPanel(false); setSearch(''); setSelectedFood(null) }}
          />

          {/* Panel */}
          <div
            className="relative w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl overflow-hidden"
            style={{ background: 'linear-gradient(135deg,#0e0e1c,#12121e)', border: '1px solid rgba(255,255,255,0.1)', maxHeight: '85vh' }}
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-1 sm:hidden">
              <div className="w-10 h-1 rounded-full bg-white/20" />
            </div>

            {/* Panel header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
              <div>
                <h3 className="text-white font-bold">Add to {MEAL_CFG[activeMeal].label}</h3>
                <p className="text-gray-500 text-xs mt-0.5">Search and select a food</p>
              </div>
              <button
                onClick={() => { setShowPanel(false); setSearch(''); setSelectedFood(null) }}
                className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Meal selector */}
            <div className="flex gap-2 px-5 pt-4 pb-3 overflow-x-auto no-scrollbar">
              {(Object.entries(MEAL_CFG) as [MealType, typeof MEAL_CFG[MealType]][]).map(([key, cfg]) => (
                <button
                  key={key}
                  onClick={() => setActiveMeal(key)}
                  className="flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200"
                  style={key === activeMeal
                    ? { background: cfg.bg, color: cfg.accent, border: `1px solid ${cfg.accent}50` }
                    : { background: 'rgba(255,255,255,0.04)', color: '#6b7280', border: '1px solid rgba(255,255,255,0.06)' }
                  }
                >
                  {cfg.label}
                </button>
              ))}
            </div>

            {/* Search input */}
            <div className="px-5 pb-3">
              <div className="relative">
                <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  ref={searchRef}
                  value={search}
                  onChange={e => { setSearch(e.target.value); setSelectedFood(null) }}
                  placeholder="Search foods, brands, categories…"
                  className="w-full bg-white/[0.05] border border-white/[0.1] text-white placeholder-gray-600 text-sm pl-10 pr-4 py-3 rounded-xl outline-none focus:border-white/20 transition-colors"
                />
                {search && (
                  <button onClick={() => { setSearch(''); setSelectedFood(null) }}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Food list */}
            <div className="overflow-y-auto" style={{ maxHeight: '40vh' }}>
              {selectedFood ? (
                /* Selected food detail */
                <div className="px-5 pb-4">
                  <div className="rounded-2xl p-4" style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)' }}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                        style={{ background: 'rgba(255,255,255,0.06)' }}>
                        {selectedFood.emoji}
                      </div>
                      <div>
                        <p className="text-white font-bold">{selectedFood.name}</p>
                        <p className="text-gray-500 text-xs">{selectedFood.brand} · {selectedFood.serving}</p>
                      </div>
                      <button
                        onClick={() => setSelectedFood(null)}
                        className="ml-auto text-gray-600 hover:text-gray-400 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>

                    {/* Macro preview */}
                    <div className="grid grid-cols-4 gap-2 mb-4">
                      {[
                        { label: 'Calories', value: Math.round(selectedFood.calories * quantity), unit: 'kcal', color: '#f97316' },
                        { label: 'Protein',  value: Math.round(selectedFood.protein  * quantity), unit: 'g',    color: '#22c55e' },
                        { label: 'Carbs',    value: Math.round(selectedFood.carbs    * quantity), unit: 'g',    color: '#3b82f6' },
                        { label: 'Fat',      value: Math.round(selectedFood.fat      * quantity), unit: 'g',    color: '#a78bfa' },
                      ].map(m => (
                        <div key={m.label} className="rounded-xl p-2.5 text-center"
                          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                          <p className="text-xs font-black" style={{ color: m.color }}>{m.value}</p>
                          <p className="text-[10px] text-gray-600">{m.unit}</p>
                          <p className="text-[10px] text-gray-500">{m.label}</p>
                        </div>
                      ))}
                    </div>

                    {/* Quantity */}
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xs text-gray-400 font-medium">Servings:</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setQuantity(q => Math.max(0.5, parseFloat((q - 0.5).toFixed(1))))}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                          style={{ background: 'rgba(255,255,255,0.07)' }}
                        >−</button>
                        <span className="text-white font-bold w-8 text-center text-sm">{quantity}</span>
                        <button
                          onClick={() => setQuantity(q => parseFloat((q + 0.5).toFixed(1)))}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                          style={{ background: 'rgba(255,255,255,0.07)' }}
                        >+</button>
                      </div>
                    </div>

                    <button
                      onClick={addFood}
                      className="w-full py-3 rounded-xl text-white font-bold text-sm transition-all duration-200 hover:-translate-y-0.5"
                      style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)', boxShadow: '0 4px 20px rgba(249,115,22,0.4)' }}
                    >
                      Add to {MEAL_CFG[activeMeal].label}
                    </button>
                  </div>
                </div>
              ) : (
                /* Search results */
                <div className="px-3 pb-4">
                  {search.trim() === '' && (
                    <p className="text-gray-600 text-xs px-2 mb-2">Popular foods</p>
                  )}
                  {searchResults.map(food => (
                    <button
                      key={food.id}
                      onClick={() => { setSelectedFood(food); setQuantity(1) }}
                      className="w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-150 hover:bg-white/[0.05] text-left"
                    >
                      <span className="text-xl flex-shrink-0 w-9 text-center">{food.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-semibold truncate">{food.name}</p>
                        <p className="text-gray-500 text-xs">{food.brand} · {food.serving}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-white text-sm font-bold">{food.calories}</p>
                        <p className="text-gray-600 text-[10px]">kcal</p>
                      </div>
                      <div className="flex flex-col gap-0.5 flex-shrink-0">
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded" style={{ background: 'rgba(34,197,94,0.12)', color: '#22c55e' }}>{food.protein}P</span>
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded" style={{ background: 'rgba(59,130,246,0.12)', color: '#60a5fa' }}>{food.carbs}C</span>
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded" style={{ background: 'rgba(167,139,250,0.12)', color: '#c4b5fd' }}>{food.fat}F</span>
                      </div>
                    </button>
                  ))}
                  {searchResults.length === 0 && (
                    <div className="text-center py-8">
                      <p className="text-gray-500 text-sm">No foods found for &quot;{search}&quot;</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
