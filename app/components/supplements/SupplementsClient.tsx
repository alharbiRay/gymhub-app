'use client'

import { useState, useMemo } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

type Category = 'all' | 'protein' | 'creatine' | 'vitamins'
type SortOption = 'featured' | 'rating' | 'price-asc' | 'price-desc' | 'reviews'

interface Supplement {
  id: number
  name: string
  brand: string
  category: Exclude<Category, 'all'>
  price: number
  pricePerServing: number
  servings: number
  rating: number
  reviews: number
  flavors: number
  pros: string[]
  cons: string[]
  stats: { label: string; value: string }[]
  tags: string[]
  certifications: string[]
  gradient: string
  accentColor: string
  featured?: boolean
  isNew?: boolean
  bestValue?: boolean
}

// ─── Config ───────────────────────────────────────────────────────────────────

const CAT_CFG = {
  all:      { label: 'All Supplements', accent: '#6b7280', glow: 'rgba(107,114,128,0.3)',  border: 'rgba(107,114,128,0.3)'  },
  protein:  { label: 'Protein',         accent: '#f97316', glow: 'rgba(249,115,22,0.3)',   border: 'rgba(249,115,22,0.3)'   },
  creatine: { label: 'Creatine',        accent: '#8b5cf6', glow: 'rgba(139,92,246,0.3)',   border: 'rgba(139,92,246,0.3)'   },
  vitamins: { label: 'Vitamins',        accent: '#10b981', glow: 'rgba(16,185,129,0.3)',   border: 'rgba(16,185,129,0.3)'   },
} satisfies Record<Category, { label: string; accent: string; glow: string; border: string }>

// ─── Data ─────────────────────────────────────────────────────────────────────

const SUPPLEMENTS: Supplement[] = [
  // ── Protein ──
  {
    id: 1,
    name: 'Gold Standard 100% Whey',
    brand: 'Optimum Nutrition',
    category: 'protein',
    price: 59.99,
    pricePerServing: 1.50,
    servings: 74,
    rating: 4.8,
    reviews: 92400,
    flavors: 20,
    pros: ['24g protein per serving', 'Mixes instantly with no clumps', '5.5g BCAAs naturally occurring', 'Low in fat & sugar'],
    cons: ['Slightly pricier than budget options', 'Some flavors use artificial sweeteners'],
    stats: [
      { label: 'Protein', value: '24g' },
      { label: 'Calories', value: '120' },
      { label: 'Carbs', value: '3g' },
      { label: 'Fat', value: '1.5g' },
    ],
    tags: ['Best Seller', 'Whey Isolate'],
    certifications: ['Informed Sport', 'GMP Certified'],
    gradient: 'linear-gradient(135deg, #f97316 0%, #ea580c 50%, #c2410c 100%)',
    accentColor: '#f97316',
    featured: true,
  },
  {
    id: 2,
    name: 'Combat 100% Whey',
    brand: 'MusclePharm',
    category: 'protein',
    price: 44.99,
    pricePerServing: 1.12,
    servings: 68,
    rating: 4.5,
    reviews: 31200,
    flavors: 12,
    pros: ['Blend of 4 whey sources', 'Excellent amino acid profile', 'Great value per serving', 'Digestive enzymes included'],
    cons: ['Slightly thicker consistency', 'Fewer flavor options vs competitors'],
    stats: [
      { label: 'Protein', value: '25g' },
      { label: 'Calories', value: '130' },
      { label: 'Carbs', value: '4g' },
      { label: 'Fat', value: '2g' },
    ],
    tags: ['Best Value', 'Whey Blend'],
    certifications: ['Informed Sport', 'NSF Certified'],
    gradient: 'linear-gradient(135deg, #fb923c 0%, #f97316 50%, #ea580c 100%)',
    accentColor: '#fb923c',
    bestValue: true,
  },
  {
    id: 3,
    name: 'Iso100 Hydrolyzed',
    brand: 'Dymatize',
    category: 'protein',
    price: 74.99,
    pricePerServing: 1.88,
    servings: 76,
    rating: 4.7,
    reviews: 48700,
    flavors: 16,
    pros: ['Hydrolyzed for fast absorption', 'Zero sugar & lactose-free', '25g pure isolate protein', 'Smooth texture'],
    cons: ['Premium price point', 'Some find taste slightly bland'],
    stats: [
      { label: 'Protein', value: '25g' },
      { label: 'Calories', value: '110' },
      { label: 'Carbs', value: '1g' },
      { label: 'Fat', value: '0.5g' },
    ],
    tags: ['Hydrolyzed', 'Lactose Free'],
    certifications: ['Informed Sport', 'Banned Substance Tested'],
    gradient: 'linear-gradient(135deg, #fbbf24 0%, #f97316 50%, #dc2626 100%)',
    accentColor: '#fbbf24',
  },
  {
    id: 4,
    name: 'Phantom Whey Isolate',
    brand: 'GymHub Pro',
    category: 'protein',
    price: 54.99,
    pricePerServing: 1.37,
    servings: 60,
    rating: 4.6,
    reviews: 8900,
    flavors: 8,
    pros: ['Cold-processed isolate', 'No artificial colors', 'Excellent mixability', 'Sustainable packaging'],
    cons: ['Newer brand, less track record', 'Limited flavor selection'],
    stats: [
      { label: 'Protein', value: '26g' },
      { label: 'Calories', value: '115' },
      { label: 'Carbs', value: '2g' },
      { label: 'Fat', value: '1g' },
    ],
    tags: ['New', 'Clean Label'],
    certifications: ['Third-Party Tested'],
    gradient: 'linear-gradient(135deg, #f97316 0%, #f59e0b 50%, #f97316 100%)',
    accentColor: '#f97316',
    isNew: true,
  },
  {
    id: 5,
    name: 'Natural Whey Protein',
    brand: 'Now Sports',
    category: 'protein',
    price: 34.99,
    pricePerServing: 0.97,
    servings: 60,
    rating: 4.3,
    reviews: 19800,
    flavors: 5,
    pros: ['Non-GMO & soy-free', 'No artificial sweeteners', 'Budget-friendly', 'Simple ingredient list'],
    cons: ['Fewer flavors', 'Texture can be gritty', 'Slightly lower protein per serving'],
    stats: [
      { label: 'Protein', value: '22g' },
      { label: 'Calories', value: '120' },
      { label: 'Carbs', value: '5g' },
      { label: 'Fat', value: '2g' },
    ],
    tags: ['Non-GMO', 'Natural'],
    certifications: ['GMP Certified', 'Informed Sport'],
    gradient: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
    accentColor: '#f97316',
  },

  // ── Creatine ──
  {
    id: 6,
    name: 'Micronized Creatine Monohydrate',
    brand: 'Optimum Nutrition',
    category: 'creatine',
    price: 29.99,
    pricePerServing: 0.30,
    servings: 114,
    rating: 4.9,
    reviews: 74300,
    flavors: 1,
    pros: ['Pure creatine monohydrate', 'Micronized for better solubility', 'Unflavored — stacks with anything', 'Best studied form of creatine'],
    cons: ['Unflavored only', 'Requires loading phase for best results'],
    stats: [
      { label: 'Creatine', value: '5g' },
      { label: 'Calories', value: '0' },
      { label: 'Carbs', value: '0g' },
      { label: 'Fat', value: '0g' },
    ],
    tags: ['Most Studied', 'Pure Form'],
    certifications: ['Informed Sport', 'NSF Certified'],
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 50%, #6d28d9 100%)',
    accentColor: '#8b5cf6',
    featured: true,
  },
  {
    id: 7,
    name: 'Con-Cret Creatine HCl',
    brand: 'ProMera Sports',
    category: 'creatine',
    price: 39.99,
    pricePerServing: 0.67,
    servings: 48,
    rating: 4.6,
    reviews: 22100,
    flavors: 6,
    pros: ['No loading phase required', 'Smaller dose needed', 'No bloating or water retention', 'Available in flavored versions'],
    cons: ['More expensive per gram', 'Less research than monohydrate'],
    stats: [
      { label: 'Creatine', value: '750mg' },
      { label: 'Calories', value: '5' },
      { label: 'Carbs', value: '0g' },
      { label: 'Fat', value: '0g' },
    ],
    tags: ['HCl Form', 'No Bloat'],
    certifications: ['GMP Certified', 'NSF Certified'],
    gradient: 'linear-gradient(135deg, #a78bfa 0%, #8b5cf6 50%, #7c3aed 100%)',
    accentColor: '#a78bfa',
    bestValue: false,
  },
  {
    id: 8,
    name: 'Kre-Alkalyn EFX',
    brand: 'EFX Sports',
    category: 'creatine',
    price: 34.99,
    pricePerServing: 0.58,
    servings: 120,
    rating: 4.4,
    reviews: 14600,
    flavors: 3,
    pros: ['pH-buffered for stability', 'No conversion to creatinine', 'No cycling required', 'Gentle on stomach'],
    cons: ['Premium form with mixed research', 'Fewer peer-reviewed studies than monohydrate'],
    stats: [
      { label: 'Creatine', value: '3g' },
      { label: 'Calories', value: '0' },
      { label: 'Carbs', value: '0g' },
      { label: 'Fat', value: '0g' },
    ],
    tags: ['pH Buffered', 'Stable Form'],
    certifications: ['Informed Sport'],
    gradient: 'linear-gradient(135deg, #c084fc 0%, #a855f7 50%, #9333ea 100%)',
    accentColor: '#c084fc',
  },
  {
    id: 9,
    name: 'Creatine Gummies',
    brand: 'GymHub Pro',
    category: 'creatine',
    price: 32.99,
    pricePerServing: 0.55,
    servings: 60,
    rating: 4.5,
    reviews: 5400,
    flavors: 4,
    pros: ['Delicious & easy to take', 'No mixing required', 'Travel-friendly', 'Great for those who hate powders'],
    cons: ['Sugar content per serving', 'Lower creatine per unit vs powder', 'More expensive form factor'],
    stats: [
      { label: 'Creatine', value: '5g' },
      { label: 'Calories', value: '25' },
      { label: 'Carbs', value: '6g' },
      { label: 'Fat', value: '0g' },
    ],
    tags: ['New Format', 'No Mixing'],
    certifications: ['GMP Certified'],
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 50%, #8b5cf6 100%)',
    accentColor: '#8b5cf6',
    isNew: true,
  },

  // ── Vitamins ──
  {
    id: 10,
    name: 'Sport Multi-Vitamin',
    brand: 'Optimum Nutrition',
    category: 'vitamins',
    price: 24.99,
    pricePerServing: 0.42,
    servings: 60,
    rating: 4.7,
    reviews: 38900,
    flavors: 1,
    pros: ['Formulated for active athletes', '100%+ of 20+ key vitamins', 'Added antioxidants for recovery', 'Affordable daily coverage'],
    cons: ['Large tablet size', 'Best taken with food'],
    stats: [
      { label: 'Vitamin C', value: '250mg' },
      { label: 'Vitamin D3', value: '2000 IU' },
      { label: 'Zinc', value: '15mg' },
      { label: 'Magnesium', value: '80mg' },
    ],
    tags: ['Athletes Formula', 'Complete Coverage'],
    certifications: ['GMP Certified', 'Informed Sport'],
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%)',
    accentColor: '#10b981',
    featured: true,
  },
  {
    id: 11,
    name: 'Vitamin D3 + K2',
    brand: 'Thorne Research',
    category: 'vitamins',
    price: 27.99,
    pricePerServing: 0.47,
    servings: 60,
    rating: 4.8,
    reviews: 29700,
    flavors: 1,
    pros: ['D3+K2 synergistic combination', 'NSF Certified for Sport', 'Supports bone & immune health', 'Small easy-to-swallow capsule'],
    cons: ['Only covers D3+K2', 'Pricier than generic D3'],
    stats: [
      { label: 'Vitamin D3', value: '5000 IU' },
      { label: 'Vitamin K2', value: '200mcg' },
      { label: 'Calories', value: '0' },
      { label: 'Carbs', value: '0g' },
    ],
    tags: ['Synergistic', 'Bone Health'],
    certifications: ['NSF Certified for Sport', 'Third-Party Tested'],
    gradient: 'linear-gradient(135deg, #34d399 0%, #10b981 50%, #059669 100%)',
    accentColor: '#34d399',
    bestValue: true,
  },
  {
    id: 12,
    name: 'Omega-3 Fish Oil',
    brand: 'Nordic Naturals',
    category: 'vitamins',
    price: 34.99,
    pricePerServing: 0.58,
    servings: 60,
    rating: 4.7,
    reviews: 52100,
    flavors: 3,
    pros: ['1280mg EPA+DHA per serving', 'No fishy aftertaste', 'Triglyceride form for better absorption', 'Sustainably sourced'],
    cons: ['Premium price for fish oil', 'Large soft gel capsules', 'Requires refrigeration after opening'],
    stats: [
      { label: 'EPA', value: '650mg' },
      { label: 'DHA', value: '450mg' },
      { label: 'Total Omega-3', value: '1280mg' },
      { label: 'Calories', value: '25' },
    ],
    tags: ['Heart Health', 'Anti-Inflammatory'],
    certifications: ['Friend of the Sea', 'IFOS 5-Star'],
    gradient: 'linear-gradient(135deg, #6ee7b7 0%, #10b981 50%, #065f46 100%)',
    accentColor: '#6ee7b7',
  },
  {
    id: 13,
    name: 'ZMA Recovery Formula',
    brand: 'GymHub Pro',
    category: 'vitamins',
    price: 22.99,
    pricePerServing: 0.38,
    servings: 60,
    rating: 4.5,
    reviews: 7200,
    flavors: 1,
    pros: ['Zinc + Magnesium + B6 combo', 'Supports testosterone levels', 'Improves sleep quality', 'Aids overnight muscle recovery'],
    cons: ['Take on empty stomach for best results', 'May cause vivid dreams initially'],
    stats: [
      { label: 'Zinc', value: '30mg' },
      { label: 'Magnesium', value: '450mg' },
      { label: 'Vitamin B6', value: '10.5mg' },
      { label: 'Calories', value: '5' },
    ],
    tags: ['Recovery', 'Sleep Support'],
    certifications: ['GMP Certified', 'Third-Party Tested'],
    gradient: 'linear-gradient(135deg, #10b981 0%, #34d399 50%, #10b981 100%)',
    accentColor: '#10b981',
    isNew: true,
  },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fmtNum(n: number): string {
  if (n >= 1000) return `${Math.floor(n / 100) / 10}k`
  return String(n)
}

function StarRating({ rating, accent }: { rating: number; accent: string }) {
  const full  = Math.floor(rating)
  const half  = rating % 1 >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: full }).map((_, i) => (
        <svg key={`f${i}`} className="w-3.5 h-3.5" fill={accent} viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      {half && (
        <svg className="w-3.5 h-3.5" viewBox="0 0 20 20">
          <defs>
            <linearGradient id={`hg-${accent.replace('#','')}`}>
              <stop offset="50%" stopColor={accent} />
              <stop offset="50%" stopColor="#374151" />
            </linearGradient>
          </defs>
          <path fill={`url(#hg-${accent.replace('#','')})`} d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      )}
      {Array.from({ length: empty }).map((_, i) => (
        <svg key={`e${i}`} className="w-3.5 h-3.5" fill="#374151" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function BottleIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 60 100" fill="none" className="w-full h-full" style={{ filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.5))' }}>
      <rect x="22" y="2" width="16" height="10" rx="3" fill={color} opacity="0.9" />
      <path d="M16 12 Q12 18 12 26 L12 82 Q12 88 18 90 L42 90 Q48 88 48 82 L48 26 Q48 18 44 12 Z" fill={color} opacity="0.85" />
      <path d="M16 12 Q12 18 12 26 L12 45 L48 45 L48 26 Q48 18 44 12 Z" fill="rgba(255,255,255,0.12)" />
      <rect x="18" y="52" width="24" height="3" rx="1.5" fill="rgba(255,255,255,0.25)" />
      <rect x="18" y="58" width="18" height="2" rx="1" fill="rgba(255,255,255,0.18)" />
      <rect x="18" y="63" width="20" height="2" rx="1" fill="rgba(255,255,255,0.18)" />
      <path d="M12 40 Q8 40 8 44 L8 48 Q8 52 12 52 L12 40Z" fill={color} opacity="0.6" />
      <path d="M48 40 Q52 40 52 44 L52 48 Q52 52 48 52 L48 40Z" fill={color} opacity="0.6" />
    </svg>
  )
}

function CategoryIcon({ category, size = 20 }: { category: Exclude<Category, 'all'>; size?: number }) {
  if (category === 'protein') {
    return (
      <svg width={size} height={size} viewBox="0 0 80 40" fill="currentColor">
        <rect x="0"  y="10" width="10" height="20" rx="3" />
        <rect x="8"  y="6"  width="8"  height="28" rx="2" />
        <rect x="16" y="14" width="48" height="12" rx="3" />
        <rect x="64" y="6"  width="8"  height="28" rx="2" />
        <rect x="70" y="10" width="10" height="20" rx="3" />
      </svg>
    )
  }
  if (category === 'creatine') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
        <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h.5v8.5A2.5 2.5 0 008 20h8a2.5 2.5 0 002.5-2.5V9H19a2 2 0 002-2V5a2 2 0 00-2-2H5zm1 2h12v2H6V5zm2 4h8v8.5a.5.5 0 01-.5.5H8.5a.5.5 0 01-.5-.5V9z" />
      </svg>
    )
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.929 4.929l2.121 2.121M16.95 16.95l2.121 2.121M4.929 19.071l2.121-2.121M16.95 7.05l2.121-2.121" strokeWidth="2" stroke="currentColor" strokeLinecap="round" fill="none" />
    </svg>
  )
}

// ─── Supplement Card ──────────────────────────────────────────────────────────

function SupplementCard({
  supp,
  isComparing,
  onToggleCompare,
  compareDisabled,
}: {
  supp: Supplement
  isComparing: boolean
  onToggleCompare: () => void
  compareDisabled: boolean
}) {
  const cfg = CAT_CFG[supp.category]

  return (
    <div
      className="relative flex flex-col rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
      style={{
        background: 'linear-gradient(135deg, #0c0c18, #10101e)',
        border: `1px solid ${isComparing ? cfg.accent : 'rgba(255,255,255,0.06)'}`,
        boxShadow: isComparing ? `0 0 0 2px ${cfg.accent}40, 0 20px 60px rgba(0,0,0,0.5)` : '0 4px 24px rgba(0,0,0,0.3)',
      }}
    >
      {/* Badge row */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center gap-1.5 flex-wrap">
        {supp.featured && (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
            style={{ background: `${cfg.accent}30`, color: cfg.accent, border: `1px solid ${cfg.accent}50` }}>
            Featured
          </span>
        )}
        {supp.bestValue && (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-yellow-500/20 text-yellow-400 border border-yellow-500/40">
            Best Value
          </span>
        )}
        {supp.isNew && (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-500/20 text-blue-400 border border-blue-500/40">
            New
          </span>
        )}
      </div>

      {/* Header gradient */}
      <div className="relative h-40 flex items-center justify-center overflow-hidden" style={{ background: supp.gradient }}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
        <div className="w-24 opacity-90">
          <BottleIcon color="rgba(255,255,255,0.25)" />
        </div>
        {/* Category tag */}
        <div className="absolute bottom-3 right-3">
          <span className="px-2 py-1 rounded-lg text-[10px] font-semibold uppercase tracking-wider bg-black/30 text-white/70 backdrop-blur-sm flex items-center gap-1">
            <CategoryIcon category={supp.category} size={10} />
            {CAT_CFG[supp.category].label}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5 gap-4">
        {/* Brand + name */}
        <div>
          <p className="text-xs font-medium uppercase tracking-widest mb-1" style={{ color: cfg.accent }}>
            {supp.brand}
          </p>
          <h3 className="text-white font-bold text-base leading-snug">{supp.name}</h3>
          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-2">
            {supp.tags.map(tag => (
              <span key={tag} className="px-2 py-0.5 rounded text-[10px] font-medium text-gray-400 bg-white/5 border border-white/[0.06]">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Rating row */}
        <div className="flex items-center gap-2">
          <StarRating rating={supp.rating} accent={cfg.accent} />
          <span className="text-white text-sm font-bold">{supp.rating}</span>
          <span className="text-gray-500 text-xs">({fmtNum(supp.reviews)})</span>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-2">
          {supp.stats.map(s => (
            <div key={s.label} className="rounded-xl p-2.5 text-center" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <p className="text-xs text-gray-500 mb-0.5">{s.label}</p>
              <p className="text-sm font-bold text-white">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Pros */}
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Pros</p>
          <ul className="space-y-1">
            {supp.pros.slice(0, 3).map(p => (
              <li key={p} className="flex items-start gap-2 text-xs text-gray-300">
                <span className="mt-0.5 flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold"
                  style={{ background: `${cfg.accent}20`, color: cfg.accent }}>✓</span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Cons */}
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Cons</p>
          <ul className="space-y-1">
            {supp.cons.slice(0, 2).map(c => (
              <li key={c} className="flex items-start gap-2 text-xs text-gray-400">
                <span className="mt-0.5 flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold bg-red-500/15 text-red-400">✗</span>
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Price row */}
        <div className="flex items-end justify-between mt-auto pt-2 border-t border-white/[0.06]">
          <div>
            <p className="text-2xl font-black text-white">${supp.price.toFixed(2)}</p>
            <p className="text-xs text-gray-500">${supp.pricePerServing.toFixed(2)}/serving · {supp.servings} servings</p>
          </div>
          {supp.flavors > 1 && (
            <p className="text-xs text-gray-500">{supp.flavors} flavors</p>
          )}
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onToggleCompare}
            disabled={compareDisabled && !isComparing}
            className="px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
            style={isComparing
              ? { background: `${cfg.accent}25`, color: cfg.accent, border: `1px solid ${cfg.accent}60` }
              : { background: 'rgba(255,255,255,0.05)', color: '#9ca3af', border: '1px solid rgba(255,255,255,0.08)' }
            }
          >
            {isComparing ? '✓ Comparing' : '+ Compare'}
          </button>
          <button
            className="px-3 py-2.5 rounded-xl text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5"
            style={{ background: supp.gradient, boxShadow: isComparing ? `0 4px 16px ${cfg.accent}40` : 'none' }}
          >
            View Deal
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Compare Bar ──────────────────────────────────────────────────────────────

function CompareBar({
  selected,
  supplements,
  onRemove,
  onClear,
  onCompare,
}: {
  selected: Set<number>
  supplements: Supplement[]
  onRemove: (id: number) => void
  onClear: () => void
  onCompare: () => void
}) {
  if (selected.size === 0) return null
  const selectedSupps = supplements.filter(s => selected.has(s.id))

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 transition-transform duration-300"
      style={{ background: 'rgba(5,5,8,0.95)', backdropFilter: 'blur(24px)', borderTop: '1px solid rgba(255,255,255,0.08)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-4">
        <div className="flex items-center gap-2 flex-1 overflow-x-auto no-scrollbar">
          <span className="text-xs text-gray-500 font-medium whitespace-nowrap">Comparing {selected.size}/3:</span>
          {selectedSupps.map(s => {
            const cfg = CAT_CFG[s.category]
            return (
              <div
                key={s.id}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap flex-shrink-0"
                style={{ background: `${cfg.accent}15`, border: `1px solid ${cfg.accent}40`, color: cfg.accent }}
              >
                {s.name}
                <button
                  onClick={() => onRemove(s.id)}
                  className="ml-1 text-gray-500 hover:text-red-400 transition-colors"
                >✕</button>
              </div>
            )
          })}
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={onClear}
            className="text-xs text-gray-500 hover:text-gray-300 transition-colors px-3 py-2"
          >
            Clear
          </button>
          <button
            onClick={onCompare}
            disabled={selected.size < 2}
            className="btn-primary text-white text-xs font-bold px-5 py-2.5 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Compare Now ({selected.size})
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Compare Modal ────────────────────────────────────────────────────────────

function CompareModal({
  selected,
  supplements,
  onClose,
}: {
  selected: Set<number>
  supplements: Supplement[]
  onClose: () => void
}) {
  const selectedSupps = supplements.filter(s => selected.has(s.id))
  if (selectedSupps.length < 2) return null

  const getBestIndex = (values: (number | null)[], higher = true): number => {
    const nums = values.map(v => v ?? (higher ? -Infinity : Infinity))
    const best = higher ? Math.max(...nums) : Math.min(...nums)
    return nums.indexOf(best)
  }

  const rows = [
    {
      section: 'Pricing',
      items: [
        { label: 'Price', values: selectedSupps.map(s => `$${s.price.toFixed(2)}`), nums: selectedSupps.map(s => s.price), higher: false },
        { label: 'Price per Serving', values: selectedSupps.map(s => `$${s.pricePerServing.toFixed(2)}`), nums: selectedSupps.map(s => s.pricePerServing), higher: false },
        { label: 'Servings', values: selectedSupps.map(s => String(s.servings)), nums: selectedSupps.map(s => s.servings), higher: true },
      ],
    },
    {
      section: 'Ratings',
      items: [
        { label: 'Rating', values: selectedSupps.map(s => `${s.rating}/5`), nums: selectedSupps.map(s => s.rating), higher: true },
        { label: 'Reviews', values: selectedSupps.map(s => fmtNum(s.reviews)), nums: selectedSupps.map(s => s.reviews), higher: true },
        { label: 'Flavors', values: selectedSupps.map(s => s.flavors > 1 ? `${s.flavors} options` : 'Unflavored'), nums: selectedSupps.map(s => s.flavors), higher: true },
      ],
    },
    {
      section: 'Nutrition',
      items: selectedSupps[0].stats.map((stat) => ({
        label: stat.label,
        values: selectedSupps.map(s => {
          const match = s.stats.find(st => st.label === stat.label)
          return match ? match.value : '—'
        }),
        nums: selectedSupps.map(s => {
          const match = s.stats.find(st => st.label === stat.label)
          if (!match) return null
          const n = parseFloat(match.value.replace(/[^0-9.]/g, ''))
          return isNaN(n) ? null : n
        }),
        higher: true,
      })),
    },
  ]

  return (
    <div className="fixed inset-0 z-50 flex flex-col" style={{ background: 'rgba(5,5,8,0.98)', backdropFilter: 'blur(32px)' }}>
      {/* Modal header */}
      <div className="flex-shrink-0 border-b border-white/[0.06] px-4 sm:px-6 py-4 flex items-center justify-between">
        <div>
          <h2 className="text-white text-lg font-black">Side-by-Side Comparison</h2>
          <p className="text-gray-500 text-xs mt-0.5">Comparing {selectedSupps.length} supplements</p>
        </div>
        <button
          onClick={onClose}
          className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Sticky product headers */}
      <div
        className="flex-shrink-0 border-b border-white/[0.06] overflow-x-auto no-scrollbar"
        style={{ background: 'rgba(12,12,24,0.8)' }}
      >
        <div className="flex min-w-max">
          <div className="w-40 flex-shrink-0 px-4 py-4 text-xs text-gray-600 font-semibold uppercase tracking-wider">Product</div>
          {selectedSupps.map(s => {
            const cfg = CAT_CFG[s.category]
            return (
              <div key={s.id} className="w-52 flex-shrink-0 px-4 py-3 flex flex-col gap-1">
                <div className="w-full h-2 rounded-full mb-1" style={{ background: s.gradient }} />
                <p className="text-xs font-medium" style={{ color: cfg.accent }}>{s.brand}</p>
                <p className="text-sm font-bold text-white leading-tight">{s.name}</p>
                <p className="text-lg font-black text-white">${s.price.toFixed(2)}</p>
                <StarRating rating={s.rating} accent={cfg.accent} />
              </div>
            )
          })}
        </div>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto overflow-x-auto">
        <div className="min-w-max">
          {rows.map(({ section, items }) => (
            <div key={section}>
              <div className="flex">
                <div className="w-40 flex-shrink-0 px-4 py-3 bg-white/[0.02] border-b border-white/[0.04]">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-500">{section}</p>
                </div>
                {selectedSupps.map(s => (
                  <div key={s.id} className="w-52 flex-shrink-0 bg-white/[0.02] border-b border-white/[0.04]" />
                ))}
              </div>
              {items.map(({ label, values, nums, higher }) => {
                const bestIdx = getBestIndex(nums, higher)
                return (
                  <div key={label} className="flex border-b border-white/[0.03] hover:bg-white/[0.015] transition-colors">
                    <div className="w-40 flex-shrink-0 px-4 py-3 flex items-center">
                      <span className="text-xs text-gray-500">{label}</span>
                    </div>
                    {values.map((val, idx) => {
                      const isBest = idx === bestIdx && nums[idx] !== null
                      const cfg = CAT_CFG[selectedSupps[idx].category]
                      return (
                        <div key={idx} className="w-52 flex-shrink-0 px-4 py-3 flex items-center gap-2"
                          style={isBest ? { background: `${cfg.accent}08` } : {}}>
                          <span className={`text-sm font-semibold ${isBest ? 'text-white' : 'text-gray-400'}`}>{val}</span>
                          {isBest && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider"
                              style={{ background: `${cfg.accent}25`, color: cfg.accent }}>
                              BEST
                            </span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )
              })}
            </div>
          ))}

          {/* Pros section */}
          <div>
            <div className="flex">
              <div className="w-40 flex-shrink-0 px-4 py-3 bg-white/[0.02] border-b border-white/[0.04]">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Pros</p>
              </div>
              {selectedSupps.map(s => (
                <div key={s.id} className="w-52 flex-shrink-0 bg-white/[0.02] border-b border-white/[0.04]" />
              ))}
            </div>
            <div className="flex border-b border-white/[0.03]">
              <div className="w-40 flex-shrink-0" />
              {selectedSupps.map(s => {
                const cfg = CAT_CFG[s.category]
                return (
                  <div key={s.id} className="w-52 flex-shrink-0 px-4 py-3">
                    <ul className="space-y-1.5">
                      {s.pros.map(p => (
                        <li key={p} className="flex items-start gap-1.5 text-xs text-gray-300">
                          <span className="mt-0.5 text-[10px] flex-shrink-0" style={{ color: cfg.accent }}>✓</span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Cons section */}
          <div>
            <div className="flex">
              <div className="w-40 flex-shrink-0 px-4 py-3 bg-white/[0.02] border-b border-white/[0.04]">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Cons</p>
              </div>
              {selectedSupps.map(s => (
                <div key={s.id} className="w-52 flex-shrink-0 bg-white/[0.02] border-b border-white/[0.04]" />
              ))}
            </div>
            <div className="flex border-b border-white/[0.03]">
              <div className="w-40 flex-shrink-0" />
              {selectedSupps.map(s => (
                <div key={s.id} className="w-52 flex-shrink-0 px-4 py-3">
                  <ul className="space-y-1.5">
                    {s.cons.map(c => (
                      <li key={c} className="flex items-start gap-1.5 text-xs text-gray-400">
                        <span className="mt-0.5 text-[10px] flex-shrink-0 text-red-400">✗</span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="flex">
              <div className="w-40 flex-shrink-0 px-4 py-3 bg-white/[0.02] border-b border-white/[0.04]">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Certifications</p>
              </div>
              {selectedSupps.map(s => (
                <div key={s.id} className="w-52 flex-shrink-0 bg-white/[0.02] border-b border-white/[0.04]" />
              ))}
            </div>
            <div className="flex border-b border-white/[0.03]">
              <div className="w-40 flex-shrink-0" />
              {selectedSupps.map(s => (
                <div key={s.id} className="w-52 flex-shrink-0 px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {s.certifications.map(c => (
                      <span key={c} className="px-2 py-0.5 rounded text-[10px] font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky buy footer */}
      <div className="flex-shrink-0 border-t border-white/[0.06] px-4 sm:px-6 py-3 overflow-x-auto no-scrollbar" style={{ background: 'rgba(12,12,24,0.9)' }}>
        <div className="flex min-w-max items-center gap-3">
          <div className="w-40 flex-shrink-0 text-xs text-gray-600 font-semibold">Buy Now</div>
          {selectedSupps.map(s => (
            <div key={s.id} className="w-52 flex-shrink-0">
              <button
                className="w-full py-2.5 rounded-xl text-white text-xs font-bold transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: s.gradient }}
              >
                ${s.price.toFixed(2)} — Get Deal
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function SupplementsClient() {
  const [category,       setCategory]       = useState<Category>('all')
  const [search,         setSearch]         = useState('')
  const [sort,           setSort]           = useState<SortOption>('featured')
  const [comparing,      setComparing]      = useState<Set<number>>(new Set())
  const [showComparison, setShowComparison] = useState(false)

  const filtered = useMemo(() => {
    let list = SUPPLEMENTS.slice()

    if (category !== 'all') list = list.filter(s => s.category === category)
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.brand.toLowerCase().includes(q) ||
        s.tags.some(t => t.toLowerCase().includes(q))
      )
    }

    list.sort((a, b) => {
      switch (sort) {
        case 'rating':     return b.rating - a.rating
        case 'price-asc':  return a.price - b.price
        case 'price-desc': return b.price - a.price
        case 'reviews':    return b.reviews - a.reviews
        default: {
          const score = (s: Supplement) => (s.featured ? 3 : 0) + (s.bestValue ? 1 : 0) + (s.isNew ? 0.5 : 0)
          return score(b) - score(a)
        }
      }
    })

    return list
  }, [category, search, sort])

  const categoryCounts = useMemo(() => {
    const counts: Partial<Record<Category, number>> = { all: SUPPLEMENTS.length }
    for (const s of SUPPLEMENTS) {
      counts[s.category] = (counts[s.category] ?? 0) + 1
    }
    return counts
  }, [])

  const toggleCompare = (id: number) => {
    setComparing(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else if (next.size < 3) {
        next.add(id)
      }
      return next
    })
  }

  return (
    <>
      {/* ── Hero header ── */}
      <section className="relative pt-24 pb-12 lg:pt-32 lg:pb-16 overflow-hidden">
        <div className="absolute inset-0 hero-bg" />
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
            <span className="text-emerald-400 text-xs font-semibold tracking-widest uppercase">Expert Reviewed</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-4">
            Find Your{' '}
            <span className="gradient-text">Perfect</span>
            <br />Supplement
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            Compare protein, creatine, and vitamins side-by-side. Expert ratings, full ingredient breakdowns, and unbiased pros &amp; cons.
          </p>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 flex-wrap">
            {[
              { value: '200+', label: 'Supplements' },
              { value: '4.7',  label: 'Avg Rating' },
              { value: '500k', label: 'Reviews' },
            ].map(s => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-black stat-number">{s.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Filter bar ── */}
      <div
        className="sticky z-30 border-b border-white/[0.06]"
        style={{ top: 'calc(var(--navbar-h, 64px))', background: 'rgba(5,5,8,0.92)', backdropFilter: 'blur(20px)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category tabs */}
          <div className="flex items-center gap-2 py-3 overflow-x-auto no-scrollbar">
            {(Object.entries(CAT_CFG) as [Category, typeof CAT_CFG[Category]][]).map(([key, cfg]) => {
              const active = key === category
              const count = categoryCounts[key] ?? 0
              return (
                <button
                  key={key}
                  onClick={() => setCategory(key)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 flex-shrink-0"
                  style={active
                    ? { background: `${cfg.accent}20`, color: cfg.accent, border: `1px solid ${cfg.accent}50`, boxShadow: `0 0 20px ${cfg.glow}` }
                    : { background: 'rgba(255,255,255,0.04)', color: '#6b7280', border: '1px solid rgba(255,255,255,0.06)' }
                  }
                >
                  {key !== 'all' && <CategoryIcon category={key as Exclude<Category,'all'>} size={14} />}
                  {cfg.label}
                  <span
                    className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                    style={active
                      ? { background: `${cfg.accent}30`, color: cfg.accent }
                      : { background: 'rgba(255,255,255,0.08)', color: '#6b7280' }
                    }
                  >{count}</span>
                </button>
              )
            })}

            {/* Spacer */}
            <div className="flex-1" />

            {/* Search */}
            <div className="relative flex-shrink-0">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search supplements…"
                className="bg-white/[0.04] border border-white/[0.08] text-white placeholder-gray-600 text-sm pl-9 pr-4 py-2 rounded-xl outline-none focus:border-white/20 transition-colors w-44"
              />
            </div>

            {/* Sort */}
            <select
              value={sort}
              onChange={e => setSort(e.target.value as SortOption)}
              className="bg-white/[0.04] border border-white/[0.08] text-gray-400 text-sm px-3 py-2 rounded-xl outline-none focus:border-white/20 transition-colors flex-shrink-0"
            >
              <option value="featured">Featured</option>
              <option value="rating">Top Rated</option>
              <option value="reviews">Most Reviewed</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* ── Grid ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" style={{ paddingBottom: comparing.size > 0 ? '6rem' : undefined }}>
        {/* Result count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-500 text-sm">
            <span className="text-white font-semibold">{filtered.length}</span> supplement{filtered.length !== 1 ? 's' : ''} found
            {comparing.size > 0 && (
              <span className="ml-3 text-xs" style={{ color: CAT_CFG.protein.accent }}>
                · {comparing.size} selected for comparison
              </span>
            )}
          </p>
          {comparing.size >= 2 && (
            <button
              onClick={() => setShowComparison(true)}
              className="btn-primary text-white text-xs font-bold px-4 py-2 rounded-xl"
            >
              Compare ({comparing.size})
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-16 h-16 rounded-2xl bg-white/[0.04] flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <p className="text-gray-500 text-sm">No supplements match your filters.</p>
            <button onClick={() => { setSearch(''); setCategory('all') }} className="mt-3 text-orange-400 text-sm hover:text-orange-300 transition-colors">
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map(supp => (
              <SupplementCard
                key={supp.id}
                supp={supp}
                isComparing={comparing.has(supp.id)}
                onToggleCompare={() => toggleCompare(supp.id)}
                compareDisabled={comparing.size >= 3}
              />
            ))}
          </div>
        )}
      </section>

      {/* ── Compare bar ── */}
      <CompareBar
        selected={comparing}
        supplements={SUPPLEMENTS}
        onRemove={id => toggleCompare(id)}
        onClear={() => setComparing(new Set())}
        onCompare={() => setShowComparison(true)}
      />

      {/* ── Compare modal ── */}
      {showComparison && comparing.size >= 2 && (
        <CompareModal
          selected={comparing}
          supplements={SUPPLEMENTS}
          onClose={() => setShowComparison(false)}
        />
      )}
    </>
  )
}
