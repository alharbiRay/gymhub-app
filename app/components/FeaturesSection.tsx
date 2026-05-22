const features = [
  {
    id: 'gym-finder',
    title: 'Gym Finder',
    description:
      'Discover thousands of partner gyms near you. Filter by amenities, price, ratings, and distance. Book a free trial class in seconds.',
    gradient: 'from-orange-500/20 to-orange-600/10',
    iconBg: 'bg-orange-500/15 border-orange-500/20',
    iconColor: 'text-orange-400',
    tag: 'Location',
    tagColor: 'bg-orange-500/10 text-orange-400',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    id: 'supplements',
    title: 'Supplements Comparison',
    description:
      'Compare thousands of supplements side by side. Ingredients, pricing, reviews, and third-party lab results — all in one place.',
    gradient: 'from-blue-500/20 to-blue-600/10',
    iconBg: 'bg-blue-500/15 border-blue-500/20',
    iconColor: 'text-blue-400',
    tag: 'Nutrition',
    tagColor: 'bg-blue-500/10 text-blue-400',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    id: 'workouts',
    title: 'Workout Library',
    description:
      'Access 500+ expert-designed workout plans for every goal — strength, fat loss, endurance, or flexibility. Video demos for every exercise.',
    gradient: 'from-green-500/20 to-green-600/10',
    iconBg: 'bg-green-500/15 border-green-500/20',
    iconColor: 'text-green-400',
    tag: 'Training',
    tagColor: 'bg-green-500/10 text-green-400',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: 'ai-coach',
    title: 'AI Coach',
    description:
      'Get a personalized fitness plan built by AI. Your coach adapts in real time based on your progress, schedule, and goals.',
    gradient: 'from-violet-500/20 to-violet-600/10',
    iconBg: 'bg-violet-500/15 border-violet-500/20',
    iconColor: 'text-violet-400',
    tag: 'AI Powered',
    tagColor: 'bg-violet-500/10 text-violet-400',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 'calories',
    title: 'Calorie Calculator',
    description:
      'Calculate your TDEE, set a calorie target, and track your intake effortlessly. Built-in macro breakdown and goal pacing.',
    gradient: 'from-yellow-500/20 to-yellow-600/10',
    iconBg: 'bg-yellow-500/15 border-yellow-500/20',
    iconColor: 'text-yellow-400',
    tag: 'Health',
    tagColor: 'bg-yellow-500/10 text-yellow-400',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 'nutrition',
    title: 'Meal Tracker',
    description:
      'Log meals with a 2M+ food database, scan barcodes, and get AI-generated meal suggestions tailored to your macros and preferences.',
    gradient: 'from-rose-500/20 to-rose-600/10',
    iconBg: 'bg-rose-500/15 border-rose-500/20',
    iconColor: 'text-rose-400',
    tag: 'Nutrition',
    tagColor: 'bg-rose-500/10 text-rose-400',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
]

function FeatureCard({ feature }: { feature: typeof features[number] }) {
  return (
    <div className="feature-card group p-7 flex flex-col gap-5">
      {/* Gradient background on card */}
      <div
        className={`absolute inset-0 rounded-[1.25rem] bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
      />

      <div className="relative z-10 flex items-start justify-between">
        {/* Icon */}
        <div className={`w-14 h-14 rounded-2xl border ${feature.iconBg} ${feature.iconColor} flex items-center justify-center flex-shrink-0`}>
          {feature.icon}
        </div>

        {/* Tag */}
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${feature.tagColor}`}>
          {feature.tag}
        </span>
      </div>

      <div className="relative z-10 flex flex-col gap-2">
        <h3 className="text-xl font-bold text-white">{feature.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
      </div>

      <div className="relative z-10 mt-auto">
        <a
          href={`#${feature.id}`}
          className={`inline-flex items-center gap-1.5 text-sm font-semibold ${feature.iconColor} opacity-70 group-hover:opacity-100 transition-opacity duration-200`}
        >
          Explore
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </div>
  )
}

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-28 bg-[#050508] overflow-hidden">

      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050508] via-[#07070f] to-[#050508] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="flex flex-col items-center text-center gap-5 mb-16">
          <span className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-gray-400 text-sm font-medium">
            <svg className="w-3.5 h-3.5 text-orange-400" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            Everything You Need
          </span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
            All Your Fitness Needs{' '}
            <span className="gradient-text">In One Place</span>
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
            Stop juggling six different apps. GymHub brings together every tool
            you need to find gyms, plan workouts, compare supplements,
            and track your nutrition — powered by AI.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex flex-col items-center gap-5">
          <div className="section-divider w-full max-w-lg" />
          <p className="text-gray-400 text-sm">
            Join 50,000+ athletes already transforming with GymHub
          </p>
          <a
            href="#"
            className="btn-primary text-white font-bold px-10 py-4 rounded-xl text-base"
          >
            Start Your Free Trial
          </a>
        </div>
      </div>
    </section>
  )
}
