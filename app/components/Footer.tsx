const footerLinks = {
  Platform: ['Gym Finder', 'Workout Library', 'AI Coach', 'Calorie Calculator', 'Meal Tracker', 'Supplements'],
  Company:  ['About Us', 'Careers', 'Blog', 'Press Kit'],
  Support:  ['Help Center', 'Privacy Policy', 'Terms of Service', 'Contact'],
}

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

export default function Footer() {
  return (
    <footer className="relative bg-[#050508] border-t border-white/[0.06] overflow-hidden">

      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

          {/* Brand column */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center text-white">
                <DumbbellIcon />
              </div>
              <span className="text-xl font-black tracking-tight text-white">
                Gym<span className="text-orange-500">Hub</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              The all-in-one fitness platform for athletes who want to train smarter,
              eat better, and live stronger.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3">
              {['Twitter', 'Instagram', 'YouTube'].map((social) => (
                <a
                  key={social}
                  href="#"
                  aria-label={social}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/15 transition-all duration-200"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group} className="flex flex-col gap-4">
              <h4 className="text-white font-semibold text-sm tracking-wide">{group}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-500 hover:text-gray-300 text-sm transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="section-divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-600 text-sm">
            © 2025 GymHub. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5 text-gray-600 text-sm">
            <span>Built for</span>
            <span className="text-orange-500 font-semibold">athletes</span>
            <span>by athletes.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
