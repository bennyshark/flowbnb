import { Link } from 'react-router-dom'
import { SignUpButton, useUser } from '@clerk/clerk-react'

const STATS = [
  { value: '10K+', label: 'Unique listings' },
  { value: '50K+', label: 'Happy guests' },
  { value: '120+', label: 'Countries' },
  { value: '4.9★', label: 'Average rating' },
]

export default function CTASection() {
  const { isSignedIn } = useUser()

  return (
    <>
      {/* ── Stats strip ──────────────────────────────────────────────────── */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl sm:text-5xl font-black text-gray-900 mb-1 tabular-nums">
                  {stat.value}
                </p>
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Big CTA banner ───────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1600&q=80"
            alt="Beautiful home"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-gray-900/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
          <div className="max-w-xl">
            <p className="text-brand-400 font-bold text-sm uppercase tracking-widest mb-4">
              Join the community
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
              Ready to find your
              <br />
              <span className="text-brand-400">dream stay?</span>
            </h2>
            <p className="text-white/70 text-lg mb-10 leading-relaxed">
              Sign up free and explore thousands of unique homes around the world.
              No booking fees for guests.
            </p>

            <div className="flex flex-wrap gap-4">
              {isSignedIn ? (
                <Link
                  to="/homes"
                  className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl px-8 py-4 transition-colors shadow-xl shadow-brand-500/30 text-lg"
                >
                  Explore homes
                  <span>→</span>
                </Link>
              ) : (
                <>
                  <SignUpButton mode="modal">
                    <button className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl px-8 py-4 transition-colors shadow-xl shadow-brand-500/30 text-lg">
                      Get started — it's free
                      <span>→</span>
                    </button>
                  </SignUpButton>
                  <Link
                    to="/homes"
                    className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 text-white font-bold rounded-xl px-8 py-4 transition-all text-lg"
                  >
                    Browse listings
                  </Link>
                </>
              )}
            </div>

            {/* Trust signals */}
            <div className="flex items-center gap-6 mt-10">
              <div className="flex -space-x-2">
                {[
                  'https://i.pravatar.cc/40?img=1',
                  'https://i.pravatar.cc/40?img=5',
                  'https://i.pravatar.cc/40?img=9',
                  'https://i.pravatar.cc/40?img=12',
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="Guest"
                    className="w-9 h-9 rounded-full ring-2 ring-gray-900 object-cover"
                    loading="lazy"
                  />
                ))}
              </div>
              <p className="text-white/70 text-sm">
                <span className="text-white font-semibold">50,000+</span> guests
                have found their perfect stay
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}