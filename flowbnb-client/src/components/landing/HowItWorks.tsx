import { Link } from 'react-router-dom'
import { Search, CalendarCheck, Home, Star, Shield, DollarSign } from 'lucide-react'

const GUEST_STEPS = [
  {
    icon: Search,
    step: '01',
    title: 'Find your place',
    desc: 'Search thousands of unique properties by location, dates, and your budget. Filter by amenities that matter to you.',
    color: 'bg-rose-50',
    iconColor: 'text-brand-500',
  },
  {
    icon: CalendarCheck,
    step: '02',
    title: 'Book instantly',
    desc: 'Secure your stay with a few clicks. Transparent pricing — no hidden fees. Pay safely with Stripe.',
    color: 'bg-amber-50',
    iconColor: 'text-amber-500',
  },
  {
    icon: Home,
    step: '03',
    title: 'Live like a local',
    desc: "Check in, unpack, and make yourself at home. Your host is just a message away if you need anything.",
    color: 'bg-emerald-50',
    iconColor: 'text-emerald-500',
  },
]

const HOST_PERKS = [
  {
    icon: DollarSign,
    title: 'Earn extra income',
    desc: 'List for free. Set your own prices and availability. Keep 97% of every booking.',
  },
  {
    icon: Shield,
    title: 'Host protection',
    desc: 'Every booking comes with AirCover for Hosts — $3M damage protection included.',
  },
  {
    icon: Star,
    title: 'Build your reputation',
    desc: 'Verified reviews and a Superhost badge help you stand out and fill more nights.',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">

        {/* ── Guest side ─────────────────────────────────────────────────── */}
        <div>
          <div className="text-center mb-14">
            <span className="inline-block bg-brand-100 text-brand-600 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
              For Guests
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Book your perfect stay in 3 steps
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              From search to check-in, we make finding and booking your next home effortless.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GUEST_STEPS.map((step) => {
              const Icon = step.icon
              return (
                <div
                  key={step.step}
                  className="bg-white rounded-2xl p-8 shadow-card hover:shadow-card-lg transition-shadow duration-300 group"
                >
                  {/* Step number + icon */}
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-14 h-14 ${step.color} rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform`}>
                      <Icon size={24} className={step.iconColor} />
                    </div>
                    <span className="text-5xl font-black text-gray-100 leading-none select-none">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── Host side — asymmetric split card ──────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

          {/* Image */}
          <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
            <img
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=80"
              alt="Host welcoming guests"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            {/* Floating earnings badge */}
            <div className="absolute bottom-6 left-6 bg-white rounded-2xl shadow-modal px-5 py-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                <DollarSign size={20} className="text-emerald-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium">Average monthly</p>
                <p className="text-lg font-black text-gray-900">$2,400 earned</p>
              </div>
            </div>
          </div>

          {/* Copy + perks */}
          <div className="lg:pl-8">
            <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              For Hosts
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-tight">
              Turn your space into
              <br />
              <span className="text-brand-500">your income</span>
            </h2>
            <p className="text-gray-500 text-lg mb-8 leading-relaxed">
              Join thousands of hosts earning extra income by sharing their homes on Flowbnb.
              It's free to list and you're always in control.
            </p>

            <div className="space-y-5 mb-10">
              {HOST_PERKS.map((perk) => {
                const Icon = perk.icon
                return (
                  <div key={perk.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-brand-500" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{perk.title}</p>
                      <p className="text-gray-500 text-sm leading-relaxed">{perk.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            <Link
              to="/hosting"
              className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl px-8 py-4 transition-colors shadow-lg shadow-brand-500/20"
            >
              Start hosting today
              <span className="text-lg">→</span>
            </Link>
          </div>
        </div>

      </div>
    </section>
  )
}