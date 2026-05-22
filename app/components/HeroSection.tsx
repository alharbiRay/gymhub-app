const stats = [
  { number: '50K+',   label: 'Active Members' },
  { number: '2,500+', label: 'Partner Gyms'   },
  { number: '500+',   label: 'Workout Plans'  },
]

const floatCards = [
  {
    pos: 'absolute -top-6 -right-10',
    cls: 'float-1',
    dot: 'bg-green-400',
    label: 'Calories Burned',
    value: '847 kcal',
    sub: '↑ 12% this week',
    subColor: 'text-green-400',
  },
  {
    pos: 'absolute -bottom-6 -left-10',
    cls: 'float-2',
    dot: 'bg-orange-400',
    label: 'Workout Streak',
    value: '21 days',
    sub: '🔥 Personal best!',
    subColor: 'text-orange-400',
  },
  {
    pos: 'absolute top-1/2 -translate-y-1/2 -left-20',
    cls: 'float-3',
    dot: 'bg-violet-400',
    label: 'AI Coach',
    value: 'Push Day',
    sub: 'Ready to go →',
    subColor: 'text-violet-400',
  },
]

export default function HeroSection() {
  return (
    <section className="relative min-h-screen hero-bg grid-pattern flex items-center overflow-hidden">

      {/* Ambient glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-orange-500/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-violet-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">

          {/* ── Left: text ── */}
          <div className="flex flex-col gap-7">

            {/* Badge */}
            <span className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 text-orange-400 text-sm font-semibold w-fit">
              <span className="w-2 h-2 bg-orange-400 rounded-full pulse-dot" />
              The #1 Fitness Platform
            </span>

            {/* Headline */}
            <h1 className="font-black leading-[0.9] tracking-tighter select-none">
              <span className="block text-white  text-6xl lg:text-7xl xl:text-[88px]">TRAIN</span>
              <span className="block gradient-text text-6xl lg:text-7xl xl:text-[88px]">SMARTER</span>
              <span className="block text-white  text-6xl lg:text-7xl xl:text-[88px] mt-2">LIVE</span>
              <span className="block text-white/20 text-6xl lg:text-7xl xl:text-[88px]">STRONGER</span>
            </h1>

            {/* Description */}
            <p className="text-gray-400 text-lg leading-relaxed max-w-lg">
              Your all-in-one fitness ecosystem — find gyms, compare supplements,
              follow AI-powered workout plans, and track your nutrition without
              switching apps.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <a href="#" className="btn-primary text-white font-bold px-8 py-4 rounded-xl text-base">
                Start Free Trial
              </a>
              <a href="#features" className="btn-secondary text-white font-semibold px-8 py-4 rounded-xl text-base flex items-center gap-2.5">
                <svg className="w-5 h-5 text-orange-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Explore Features
              </a>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-8 pt-5 mt-1 border-t border-white/[0.07]">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-3xl font-black stat-number leading-none">{s.number}</div>
                  <div className="text-sm text-gray-500 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: ring visual ── */}
          <div className="relative flex items-center justify-center py-16 lg:py-0">

            {/* Background glow */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-80 h-80 bg-orange-500/6 rounded-full blur-3xl" />
            </div>

            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">

              {/* Outer dashed spinning ring */}
              <div
                className="spin-slow absolute inset-0 rounded-full"
                style={{ border: '2px dashed rgba(249,115,22,0.22)' }}
              />

              {/* Inner dashed counter-spinning ring */}
              <div
                className="spin-reverse absolute inset-5 rounded-full"
                style={{ border: '2px dashed rgba(139,92,246,0.22)' }}
              />

              {/* Gradient border ring */}
              <div
                className="absolute inset-10 rounded-full p-[3px]"
                style={{
                  background:
                    'conic-gradient(from 0deg, #f97316, #8b5cf6, #3b82f6, #f97316)',
                }}
              >
                {/* Inner dark fill */}
                <div
                  className="w-full h-full rounded-full flex flex-col items-center justify-center gap-3"
                  style={{ background: '#050508' }}
                >
                  {/* Dumbbell SVG */}
                  <svg viewBox="0 0 100 48" fill="none" className="w-16 h-auto">
                    {/* Left weight plates */}
                    <rect x="0"  y="12" width="10" height="24" rx="4" fill="#f97316" opacity="0.9" />
                    <rect x="8"  y="8"  width="8"  height="32" rx="3" fill="#f97316" />
                    {/* Bar */}
                    <rect x="16" y="19" width="68" height="10" rx="4" fill="url(#barGrad)" />
                    {/* Right weight plates */}
                    <rect x="84" y="8"  width="8"  height="32" rx="3" fill="#f97316" />
                    <rect x="90" y="12" width="10" height="24" rx="4" fill="#f97316" opacity="0.9" />
                    <defs>
                      <linearGradient id="barGrad" x1="0" y1="0" x2="100" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%"   stopColor="#f97316" />
                        <stop offset="50%"  stopColor="#c084fc" />
                        <stop offset="100%" stopColor="#f97316" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <div className="text-xs font-semibold text-gray-400 tracking-widest uppercase">
                    Your Fitness Hub
                  </div>

                  {/* Mini progress ring */}
                  <div className="flex items-center gap-1 mt-1">
                    {[1,2,3,4,5].map((i) => (
                      <div
                        key={i}
                        className={`h-1.5 rounded-full ${i <= 4 ? 'bg-orange-500' : 'bg-white/10'}`}
                        style={{ width: i <= 4 ? '20px' : '12px' }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating stat cards */}
              {floatCards.map((c) => (
                <div key={c.label} className={`${c.pos} ${c.cls} hidden sm:block`}>
                  <div
                    className="rounded-2xl p-3.5 shadow-2xl min-w-[130px]"
                    style={{
                      background: 'linear-gradient(135deg, #0f0f1c, #151528)',
                      border: '1px solid rgba(255,255,255,0.09)',
                    }}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className={`w-2 h-2 ${c.dot} rounded-full pulse-dot`} />
                      <span className="text-[11px] text-gray-400 font-medium">{c.label}</span>
                    </div>
                    <div className="text-[17px] font-black text-white leading-tight">{c.value}</div>
                    <div className={`text-[11px] mt-0.5 font-medium ${c.subColor}`}>{c.sub}</div>
                  </div>
                </div>
              ))}

              {/* Dot markers on rings */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-orange-500 rounded-full shadow-[0_0_12px_4px_rgba(249,115,22,0.6)]" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-violet-500 rounded-full shadow-[0_0_12px_4px_rgba(139,92,246,0.6)]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#050508] to-transparent pointer-events-none" />

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs text-gray-400 tracking-widest uppercase">Scroll</span>
        <svg className="w-4 h-4 text-gray-400 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  )
}
