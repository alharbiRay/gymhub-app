'use client'

import { useState, useMemo } from 'react'

// ── Types ────────────────────────────────────────────────────────────────────
type SortOption = 'match' | 'rating' | 'price-asc' | 'price-desc' | 'distance'
type TagColor   = 'orange' | 'blue' | 'green' | 'violet' | 'gold'

interface Gym {
  id: number
  name: string
  location: string
  distanceKm: number
  rating: number
  reviews: number
  pricePerMonth: number
  verified: boolean
  tag?: string
  tagColor?: TagColor
  amenities: string[]
  gradient: string
  hours: string
  featured: boolean
}

interface Filters {
  priceMax:    number | null
  distanceMax: number | null
  ratingMin:   number
  amenities:   string[]
}

// ── Helpers ──────────────────────────────────────────────────────────────────
function fmtNum(n: number): string {
  if (n >= 1000) return `${Math.floor(n / 100) / 10}k`
  return String(n)
}

// ── Constants ─────────────────────────────────────────────────────────────────
const DEFAULT_FILTERS: Filters = { priceMax: null, distanceMax: null, ratingMin: 0, amenities: [] }

const AMENITY_OPTIONS = [
  'Pool', 'Sauna', 'Parking', 'Cardio Zone', 'Free Weights',
  'Group Classes', 'Personal Training', 'Locker Rooms', 'Juice Bar',
  'Kids Area', 'Basketball Court', 'Yoga Studio',
]

const TAG_STYLES: Record<TagColor, string> = {
  orange: 'bg-orange-500/20 text-orange-300',
  blue:   'bg-blue-500/20   text-blue-300',
  green:  'bg-green-500/20  text-green-300',
  violet: 'bg-violet-500/20 text-violet-300',
  gold:   'bg-yellow-500/20 text-yellow-300',
}

const GYMS: Gym[] = [
  {
    id: 1, name: 'Apex Performance Center', location: 'Downtown',
    distanceKm: 0.8, rating: 4.9, reviews: 1842, pricePerMonth: 129,
    verified: true, tag: 'Most Popular', tagColor: 'orange',
    amenities: ['Pool', 'Sauna', 'Parking', 'Group Classes', 'Personal Training', 'Juice Bar'],
    gradient: 'linear-gradient(140deg, #431407 0%, #9a3412 55%, #ea580c 100%)',
    hours: '24 / 7', featured: true,
  },
  {
    id: 2, name: 'AquaFit Elite', location: 'Marina District',
    distanceKm: 1.2, rating: 4.7, reviews: 934, pricePerMonth: 79,
    verified: true, tag: 'Top Rated', tagColor: 'blue',
    amenities: ['Pool', 'Cardio Zone', 'Sauna', 'Locker Rooms', 'Kids Area'],
    gradient: 'linear-gradient(140deg, #082f49 0%, #075985 55%, #0369a1 100%)',
    hours: '5 am – 11 pm', featured: true,
  },
  {
    id: 3, name: 'Nexus Fitness Club', location: 'Midtown',
    distanceKm: 2.1, rating: 4.6, reviews: 712, pricePerMonth: 49,
    verified: false, tag: 'Best Value', tagColor: 'green',
    amenities: ['Free Weights', 'Cardio Zone', 'Group Classes', 'Locker Rooms'],
    gradient: 'linear-gradient(140deg, #052e16 0%, #15803d 55%, #22c55e 100%)',
    hours: '6 am – 10 pm', featured: false,
  },
  {
    id: 4, name: 'Velocity Sports Complex', location: 'Westside',
    distanceKm: 3.4, rating: 4.8, reviews: 1103, pricePerMonth: 99,
    verified: true, tag: 'New', tagColor: 'violet',
    amenities: ['Basketball Court', 'Free Weights', 'Group Classes', 'Parking', 'Locker Rooms', 'Cardio Zone'],
    gradient: 'linear-gradient(140deg, #2e1065 0%, #6d28d9 55%, #8b5cf6 100%)',
    hours: '5 am – 12 am', featured: false,
  },
  {
    id: 5, name: 'Iron Temple', location: 'South District',
    distanceKm: 4.8, rating: 4.5, reviews: 638, pricePerMonth: 39,
    verified: false, amenities: ['Free Weights', 'Cardio Zone', 'Locker Rooms'],
    gradient: 'linear-gradient(140deg, #1c0a02 0%, #7c2d12 55%, #c2410c 100%)',
    hours: '6 am – 10 pm', featured: false,
  },
  {
    id: 6, name: 'Zenith Wellness Studio', location: 'East Quarter',
    distanceKm: 2.7, rating: 4.4, reviews: 519, pricePerMonth: 89,
    verified: true,
    amenities: ['Yoga Studio', 'Sauna', 'Personal Training', 'Locker Rooms', 'Juice Bar'],
    gradient: 'linear-gradient(140deg, #0f172a 0%, #1e3a5f 55%, #3b82f6 100%)',
    hours: '6 am – 9 pm', featured: false,
  },
  {
    id: 7, name: 'PowerHouse Gym', location: 'North Heights',
    distanceKm: 5.3, rating: 4.3, reviews: 427, pricePerMonth: 59,
    verified: false,
    amenities: ['Free Weights', 'Cardio Zone', 'Parking', 'Locker Rooms'],
    gradient: 'linear-gradient(140deg, #1a0a00 0%, #b45309 55%, #d97706 100%)',
    hours: '5 am – 11 pm', featured: false,
  },
  {
    id: 8, name: 'Elite Athletic Club', location: 'Financial District',
    distanceKm: 1.8, rating: 4.8, reviews: 2104, pricePerMonth: 199,
    verified: true, tag: 'Premium', tagColor: 'gold',
    amenities: ['Pool', 'Sauna', 'Parking', 'Personal Training', 'Juice Bar', 'Basketball Court', 'Group Classes', 'Yoga Studio'],
    gradient: 'linear-gradient(140deg, #0f0f0f 0%, #292524 55%, #57534e 100%)',
    hours: '24 / 7', featured: true,
  },
  {
    id: 9, name: 'CrossCore Training', location: 'Harbor View',
    distanceKm: 6.2, rating: 4.6, reviews: 381, pricePerMonth: 69,
    verified: true,
    amenities: ['Free Weights', 'Group Classes', 'Cardio Zone', 'Locker Rooms'],
    gradient: 'linear-gradient(140deg, #450a0a 0%, #b91c1c 55%, #ef4444 100%)',
    hours: '5 am – 10 pm', featured: false,
  },
]

// ── Sub-components ───────────────────────────────────────────────────────────
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="w-3.5 h-3.5"
          fill={rating >= i - 0.25 ? '#f97316' : rating >= i - 0.75 ? 'url(#half)' : 'none'}
          stroke="#f97316"
          strokeWidth="1.5"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/25 text-orange-400 text-xs font-medium px-3 py-1.5 rounded-full">
      {label}
      <button onClick={onRemove} className="hover:text-white transition-colors leading-none">
        <svg viewBox="0 0 12 12" fill="currentColor" className="w-3 h-3">
          <path d="M6 4.586L9.293 1.293a1 1 0 111.414 1.414L7.414 6l3.293 3.293a1 1 0 01-1.414 1.414L6 7.414l-3.293 3.293a1 1 0 01-1.414-1.414L4.586 6 1.293 2.707A1 1 0 012.707 1.293L6 4.586z" />
        </svg>
      </button>
    </span>
  )
}

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-5 text-center">
      <div className="w-20 h-20 rounded-full bg-white/[0.04] border border-white/[0.06] flex items-center justify-center">
        <svg className="w-9 h-9 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <div>
        <h3 className="text-white font-bold text-xl mb-1">No gyms match your filters</h3>
        <p className="text-gray-500 text-sm max-w-xs">Try broadening your search or removing some filters.</p>
      </div>
      <button
        onClick={onClear}
        className="btn-secondary text-white text-sm font-semibold px-6 py-2.5 rounded-xl"
      >
        Clear all filters
      </button>
    </div>
  )
}

function GymCard({
  gym,
  isFavorite,
  onToggleFavorite,
}: {
  gym: Gym
  isFavorite: boolean
  onToggleFavorite: () => void
}) {
  const SHOW_AMENITIES = 4

  return (
    <article
      className="group rounded-2xl overflow-hidden border border-white/[0.06] flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-white/[0.14] hover:shadow-[0_24px_64px_rgba(0,0,0,0.6)]"
      style={{ background: 'linear-gradient(160deg, #0d0d1a, #111120)' }}
    >
      {/* ── Photo header ── */}
      <div className="relative h-44 flex-shrink-0 overflow-hidden" style={{ background: gym.gradient }}>

        {/* Dot-grid texture */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.25) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
            opacity: 0.18,
          }}
        />

        {/* Silhouette dumbbell — decorative */}
        <div className="absolute inset-0 flex items-center justify-center" style={{ opacity: 0.12 }}>
          <svg viewBox="0 0 140 60" fill="white" className="w-36 h-auto rotate-[-8deg]">
            <rect x="0"  y="16" width="16" height="28" rx="6" />
            <rect x="12" y="10" width="12" height="40" rx="4" />
            <rect x="24" y="22" width="92" height="16" rx="6" />
            <rect x="116" y="10" width="12" height="40" rx="4" />
            <rect x="124" y="16" width="16" height="28" rx="6" />
          </svg>
        </div>

        {/* Bottom gradient fade to card body */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#0d0d1a]/80 to-transparent pointer-events-none" />

        {/* Tag badge */}
        {gym.tag && gym.tagColor && (
          <span className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full backdrop-blur-sm ${TAG_STYLES[gym.tagColor]}`}>
            {gym.tag}
          </span>
        )}

        {/* Hours badge */}
        <span className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm text-white/75 text-[11px] font-medium px-2.5 py-1 rounded-lg">
          {gym.hours}
        </span>

        {/* Favorite button */}
        <button
          onClick={onToggleFavorite}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
            isFavorite
              ? 'bg-orange-500 text-white shadow-[0_0_16px_rgba(249,115,22,0.6)]'
              : 'bg-black/40 backdrop-blur-sm text-white/50 hover:text-white hover:bg-black/60'
          }`}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* ── Body ── */}
      <div className="flex flex-col gap-3 p-5 flex-1">

        {/* Name + verified */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-white font-bold text-[15px] leading-snug">{gym.name}</h3>
          {gym.verified && (
            <span className="shrink-0 flex items-center gap-1 text-[11px] font-semibold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3">
                <path fillRule="evenodd" d="M8 15A7 7 0 108 1a7 7 0 000 14zm3.707-9.293a1 1 0 00-1.414-1.414L7 7.586 5.707 6.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Verified
            </span>
          )}
        </div>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-gray-400 text-sm">
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-orange-500 shrink-0">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          <span className="truncate">{gym.location}</span>
          <span className="text-gray-700 shrink-0">·</span>
          <span className="text-gray-500 shrink-0">{gym.distanceKm} km</span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <StarRating rating={gym.rating} />
          <span className="text-white font-semibold text-sm">{gym.rating}</span>
          <span className="text-gray-500 text-xs">({fmtNum(gym.reviews)})</span>
        </div>

        {/* Amenity pills */}
        <div className="flex flex-wrap gap-1.5">
          {gym.amenities.slice(0, SHOW_AMENITIES).map((a) => (
            <span
              key={a}
              className="text-[11px] text-gray-400 bg-white/[0.05] border border-white/[0.07] px-2 py-0.5 rounded-full"
            >
              {a}
            </span>
          ))}
          {gym.amenities.length > SHOW_AMENITIES && (
            <span className="text-[11px] text-gray-600 px-1 py-0.5">
              +{gym.amenities.length - SHOW_AMENITIES} more
            </span>
          )}
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/[0.06]">
          <div className="leading-none">
            <span className="text-2xl font-black text-white">${gym.pricePerMonth}</span>
            <span className="text-gray-500 text-xs ml-1">/mo</span>
          </div>
          <button className="btn-primary text-white text-xs font-bold px-4 py-2.5 rounded-xl">
            Book Free Trial
          </button>
        </div>
      </div>
    </article>
  )
}

function FilterRow({
  label,
  options,
  active,
  onSelect,
}: {
  label: string
  options: { value: number | null | string; display: string }[]
  active: number | null | string
  onSelect: (v: number | null | string) => void
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <h4 className="text-[11px] font-bold uppercase tracking-widest text-gray-500">{label}</h4>
      <div className="flex flex-col gap-1">
        {options.map(({ value, display }) => {
          const isActive = active === value
          return (
            <button
              key={String(value)}
              onClick={() => onSelect(value)}
              className={`text-left text-sm px-3 py-2 rounded-xl transition-all duration-150 ${
                isActive
                  ? 'bg-orange-500/15 text-orange-400 border border-orange-500/30 font-semibold'
                  : 'text-gray-400 hover:text-white hover:bg-white/[0.05] border border-transparent'
              }`}
            >
              {display}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function FilterPanel({
  filters,
  setFilters,
  hasActive,
  onClear,
}: {
  filters: Filters
  setFilters: (f: Filters) => void
  hasActive: boolean
  onClear: () => void
}) {
  const toggleAmenity = (a: string) => {
    const next = filters.amenities.includes(a)
      ? filters.amenities.filter((x) => x !== a)
      : [...filters.amenities, a]
    setFilters({ ...filters, amenities: next })
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-white font-bold text-sm">Filters</span>
        {hasActive && (
          <button onClick={onClear} className="text-xs font-medium text-orange-400 hover:text-orange-300 transition-colors">
            Clear all
          </button>
        )}
      </div>

      <div className="section-divider" />

      <FilterRow
        label="Price / Month"
        active={filters.priceMax}
        onSelect={(v) => setFilters({ ...filters, priceMax: v as number | null })}
        options={[
          { value: null, display: 'Any price' },
          { value: 50,   display: 'Under $50' },
          { value: 100,  display: '$50 – $100' },
          { value: 150,  display: '$100 – $150' },
        ]}
      />

      <div className="section-divider" />

      <FilterRow
        label="Distance"
        active={filters.distanceMax}
        onSelect={(v) => setFilters({ ...filters, distanceMax: v as number | null })}
        options={[
          { value: null, display: 'Any distance' },
          { value: 1,    display: 'Under 1 km' },
          { value: 3,    display: 'Under 3 km' },
          { value: 5,    display: 'Under 5 km' },
        ]}
      />

      <div className="section-divider" />

      <FilterRow
        label="Minimum Rating"
        active={filters.ratingMin}
        onSelect={(v) => setFilters({ ...filters, ratingMin: v as number })}
        options={[
          { value: 0,   display: 'Any rating' },
          { value: 4.5, display: '⭐ 4.5+ — Excellent' },
          { value: 4.0, display: '⭐ 4.0+ — Very Good' },
          { value: 3.5, display: '⭐ 3.5+ — Good' },
        ]}
      />

      <div className="section-divider" />

      {/* Amenities */}
      <div className="flex flex-col gap-2.5">
        <h4 className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Amenities</h4>
        <div className="flex flex-col gap-2">
          {AMENITY_OPTIONS.map((amenity) => {
            const checked = filters.amenities.includes(amenity)
            return (
              <button
                key={amenity}
                onClick={() => toggleAmenity(amenity)}
                className="flex items-center gap-2.5 text-left group py-0.5"
              >
                <div
                  className={`w-4 h-4 rounded flex items-center justify-center border transition-all duration-150 ${
                    checked
                      ? 'bg-orange-500 border-orange-500'
                      : 'border-white/20 group-hover:border-white/40'
                  }`}
                >
                  {checked && (
                    <svg viewBox="0 0 12 12" fill="none" className="w-2.5 h-2.5">
                      <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <span className={`text-sm transition-colors ${checked ? 'text-white font-medium' : 'text-gray-400 group-hover:text-gray-300'}`}>
                  {amenity}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────────
export default function GymFinderClient() {
  const [query,              setQuery]              = useState('')
  const [sort,               setSort]               = useState<SortOption>('match')
  const [filters,            setFilters]            = useState<Filters>(DEFAULT_FILTERS)
  const [favorites,          setFavorites]          = useState<Set<number>>(new Set())
  const [showMobileFilters,  setShowMobileFilters]  = useState(false)

  const hasActive   = filters.priceMax !== null || filters.distanceMax !== null || filters.ratingMin > 0 || filters.amenities.length > 0
  const activeCount = (filters.priceMax ? 1 : 0) + (filters.distanceMax ? 1 : 0) + (filters.ratingMin ? 1 : 0) + filters.amenities.length

  const clearFilters    = () => setFilters(DEFAULT_FILTERS)
  const toggleFavorite  = (id: number) =>
    setFavorites((prev) => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s })

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = GYMS.filter((gym) => {
      if (q && !gym.name.toLowerCase().includes(q) && !gym.location.toLowerCase().includes(q)) return false
      if (filters.priceMax    !== null && gym.pricePerMonth > filters.priceMax)    return false
      if (filters.distanceMax !== null && gym.distanceKm   > filters.distanceMax) return false
      if (gym.rating < filters.ratingMin) return false
      if (filters.amenities.length > 0 && !filters.amenities.every((a) => gym.amenities.includes(a))) return false
      return true
    })

    switch (sort) {
      case 'rating':     list = [...list].sort((a, b) => b.rating        - a.rating);        break
      case 'price-asc':  list = [...list].sort((a, b) => a.pricePerMonth - b.pricePerMonth); break
      case 'price-desc': list = [...list].sort((a, b) => b.pricePerMonth - a.pricePerMonth); break
      case 'distance':   list = [...list].sort((a, b) => a.distanceKm   - b.distanceKm);   break
      default:           list = [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break
    }
    return list
  }, [query, filters, sort])

  return (
    <div className="pt-16 lg:pt-20">

      {/* ── Hero search ─────────────────────────────────────────────────── */}
      <div className="relative hero-bg grid-pattern py-14 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050508] pointer-events-none" />
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-orange-500/8 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-60 h-60 bg-violet-500/8 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-5">
          <span className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 text-orange-400 text-sm font-semibold">
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            2,500+ Partner Gyms
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
            Find Your <span className="gradient-text">Perfect Gym</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl">
            Filter by price, distance, and amenities. Book a free trial in seconds.
          </p>

          {/* Search bar */}
          <div className="w-full flex gap-3 mt-1">
            <div className="relative flex-1">
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none"
                fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by gym name or neighbourhood…"
                className="w-full bg-[#0f0f1c]/90 backdrop-blur-sm border border-white/10 text-white placeholder-gray-500 pl-11 pr-10 py-4 rounded-2xl text-sm focus:outline-none focus:border-orange-500/50 focus:bg-[#141428] transition-all duration-200"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                >
                  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              )}
            </div>
            <button className="btn-primary text-white font-bold px-7 py-4 rounded-2xl text-sm shrink-0">
              Search
            </button>
          </div>

          {/* Quick-filter pills */}
          <div className="flex flex-wrap justify-center gap-2">
            {['24/7 Access', 'Pool', 'Personal Training', 'Under $50/mo', 'Under 2 km'].map((tag) => (
              <button
                key={tag}
                className="text-xs text-gray-400 hover:text-white bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.08] hover:border-white/[0.15] px-3 py-1.5 rounded-full transition-all duration-200"
                onClick={() => {
                  if (tag === 'Pool')                setFilters({ ...filters, amenities: [...new Set([...filters.amenities, 'Pool'])] })
                  if (tag === 'Personal Training')   setFilters({ ...filters, amenities: [...new Set([...filters.amenities, 'Personal Training'])] })
                  if (tag === 'Under $50/mo')        setFilters({ ...filters, priceMax: 50 })
                  if (tag === 'Under 2 km')          setFilters({ ...filters, distanceMax: 3 })
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main content ─────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex gap-8">

          {/* ── Sidebar ── */}
          <aside className="hidden lg:block w-60 xl:w-64 shrink-0">
            <div
              className="sticky top-24 rounded-2xl p-5 border border-white/[0.06]"
              style={{ background: 'linear-gradient(160deg, #0c0c18, #0f0f1e)' }}
            >
              <FilterPanel
                filters={filters}
                setFilters={setFilters}
                hasActive={hasActive}
                onClear={clearFilters}
              />
            </div>
          </aside>

          {/* ── Results ── */}
          <div className="flex-1 min-w-0">

            {/* Toolbar */}
            <div className="flex items-center justify-between gap-4 mb-5 flex-wrap">
              <div className="flex items-center gap-3">
                {/* Mobile filter button */}
                <button
                  onClick={() => setShowMobileFilters(true)}
                  className="lg:hidden flex items-center gap-2 bg-white/[0.05] border border-white/10 text-white text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-white/[0.08] transition-colors"
                >
                  <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                  Filters
                  {activeCount > 0 && (
                    <span className="w-5 h-5 rounded-full bg-orange-500 text-white text-[10px] font-black flex items-center justify-center">
                      {activeCount}
                    </span>
                  )}
                </button>
                <p className="text-gray-400 text-sm">
                  <span className="text-white font-semibold">{results.length}</span> gym{results.length !== 1 ? 's' : ''} found
                </p>
              </div>

              {/* Sort */}
              <div className="flex items-center gap-2">
                <span className="text-gray-500 text-xs hidden sm:block">Sort:</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOption)}
                  className="bg-[#0f0f1c] border border-white/10 text-white text-sm px-3 py-2 rounded-xl focus:outline-none focus:border-orange-500/40 cursor-pointer"
                >
                  <option value="match">Best Match</option>
                  <option value="rating">Top Rated</option>
                  <option value="price-asc">Price: Low → High</option>
                  <option value="price-desc">Price: High → Low</option>
                  <option value="distance">Nearest First</option>
                </select>
              </div>
            </div>

            {/* Active filter chips */}
            {hasActive && (
              <div className="flex flex-wrap gap-2 mb-5">
                {filters.priceMax && (
                  <FilterChip label={`Under $${filters.priceMax}/mo`} onRemove={() => setFilters({ ...filters, priceMax: null })} />
                )}
                {filters.distanceMax && (
                  <FilterChip label={`Under ${filters.distanceMax} km`} onRemove={() => setFilters({ ...filters, distanceMax: null })} />
                )}
                {filters.ratingMin > 0 && (
                  <FilterChip label={`${filters.ratingMin}+ stars`} onRemove={() => setFilters({ ...filters, ratingMin: 0 })} />
                )}
                {filters.amenities.map((a) => (
                  <FilterChip
                    key={a}
                    label={a}
                    onRemove={() => setFilters({ ...filters, amenities: filters.amenities.filter((x) => x !== a) })}
                  />
                ))}
              </div>
            )}

            {/* Grid or empty */}
            {results.length === 0 ? (
              <EmptyState onClear={clearFilters} />
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {results.map((gym) => (
                  <GymCard
                    key={gym.id}
                    gym={gym}
                    isFavorite={favorites.has(gym.id)}
                    onToggleFavorite={() => toggleFavorite(gym.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Mobile filter drawer ─────────────────────────────────────────── */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setShowMobileFilters(false)}
          />

          {/* Sheet */}
          <div
            className="absolute bottom-0 left-0 right-0 max-h-[88vh] rounded-t-3xl border-t border-white/[0.08] flex flex-col overflow-hidden"
            style={{ background: '#0c0c18' }}
          >
            {/* Handle + header */}
            <div className="shrink-0 px-5 pt-4 pb-3 border-b border-white/[0.06]">
              <div className="w-10 h-1 bg-white/20 rounded-full mx-auto mb-4" />
              <div className="flex items-center justify-between">
                <h3 className="text-white font-bold">Filters</h3>
                <button onClick={() => setShowMobileFilters(false)} className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Scrollable content */}
            <div className="overflow-y-auto flex-1 px-5 py-5">
              <FilterPanel
                filters={filters}
                setFilters={setFilters}
                hasActive={hasActive}
                onClear={clearFilters}
              />
            </div>

            {/* Apply button */}
            <div className="shrink-0 px-5 py-4 border-t border-white/[0.06]">
              <button
                onClick={() => setShowMobileFilters(false)}
                className="btn-primary w-full text-white font-bold py-4 rounded-2xl text-sm"
              >
                Show {results.length} gym{results.length !== 1 ? 's' : ''}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
