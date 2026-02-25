import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin, Calendar, Users } from 'lucide-react'

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80',  // mountains
  'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1600&q=80',  // beach house
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&q=80',  // lake cabin
]

const POPULAR_DESTINATIONS = [
  { label: 'Bali', emoji: '🌴' },
  { label: 'Santorini', emoji: '🇬🇷' },
  { label: 'Tokyo', emoji: '🗼' },
  { label: 'New York', emoji: '🗽' },
  { label: 'Maldives', emoji: '🏝️' },
  { label: 'Paris', emoji: '🗺️' },
]

export default function HeroSection() {
  const navigate = useNavigate()
  const [activeImg] = useState(0)
  const [location, setLocation] = useState('')
  const [activeTab, setActiveTab] = useState<'stays' | 'experiences'>('stays')

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    navigate(`/homes${location ? `?location=${encodeURIComponent(location)}` : ''}`)
  }

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">

      {/* ── Background image with overlay ──────────────────────────────── */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGES[activeImg]}
          alt="Beautiful destination"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Gradient: dark at bottom, lighter on top-right so text pops left */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      {/* ── Content ────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-20">
        <div className="max-w-2xl">

          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-1.5 mb-6 animate-fade-in">
            <span className="w-2 h-2 bg-brand-400 rounded-full animate-pulse" />
            <span className="text-white text-sm font-medium">Over 10,000 unique stays worldwide</span>
          </div>

          {/* Headline */}
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] tracking-tight mb-6 animate-slide-up"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", animationDelay: '0.05s' }}
          >
            Find your next
            <br />
            <span className="text-brand-400">perfect stay</span>
          </h1>

          <p className="text-lg sm:text-xl text-white/80 mb-10 leading-relaxed animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Discover unique homes, private villas, and cozy retreats
            <br className="hidden sm:block" /> hosted by locals around the world.
          </p>

          {/* ── Search card ──────────────────────────────────────────── */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden animate-slide-up" style={{ animationDelay: '0.15s' }}>

            {/* Stays / Experiences tabs */}
            <div className="flex border-b border-gray-100">
              {(['stays', 'experiences'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`
                    flex-1 py-3.5 text-sm font-semibold capitalize transition-colors
                    ${activeTab === tab
                      ? 'text-brand-500 border-b-2 border-brand-500'
                      : 'text-gray-500 hover:text-gray-700'}
                  `}
                >
                  {tab}
                </button>
              ))}
            </div>

            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row">
              {/* Location */}
              <div className="flex-1 flex items-center gap-3 px-5 py-4 border-b sm:border-b-0 sm:border-r border-gray-100 group">
                <MapPin size={18} className="text-brand-500 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <label className="block text-xs font-bold text-gray-900 mb-0.5">Where</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Search destinations"
                    className="w-full text-sm text-gray-600 placeholder-gray-400 outline-none bg-transparent"
                  />
                </div>
              </div>

              {/* Check-in */}
              <div className="flex items-center gap-3 px-5 py-4 border-b sm:border-b-0 sm:border-r border-gray-100">
                <Calendar size={18} className="text-brand-500 flex-shrink-0" />
                <div>
                  <p className="text-xs font-bold text-gray-900 mb-0.5">Check in</p>
                  <p className="text-sm text-gray-400">Add dates</p>
                </div>
              </div>

              {/* Check-out */}
              <div className="flex items-center gap-3 px-5 py-4 border-b sm:border-b-0 sm:border-r border-gray-100">
                <Calendar size={18} className="text-brand-500 flex-shrink-0" />
                <div>
                  <p className="text-xs font-bold text-gray-900 mb-0.5">Check out</p>
                  <p className="text-sm text-gray-400">Add dates</p>
                </div>
              </div>

              {/* Guests + Search button */}
              <div className="flex items-center gap-3 px-5 py-4">
                <Users size={18} className="text-brand-500 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-xs font-bold text-gray-900 mb-0.5">Who</p>
                  <p className="text-sm text-gray-400">Add guests</p>
                </div>
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white rounded-xl px-5 py-3 text-sm font-bold transition-colors flex-shrink-0 shadow-lg shadow-brand-500/30"
                >
                  <Search size={16} />
                  <span className="hidden sm:inline">Search</span>
                </button>
              </div>
            </form>
          </div>

          {/* ── Popular destinations ──────────────────────────────────── */}
          <div className="mt-6 flex flex-wrap gap-2 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <span className="text-white/60 text-sm self-center mr-1">Popular:</span>
            {POPULAR_DESTINATIONS.map((dest) => (
              <button
                key={dest.label}
                onClick={() => navigate(`/homes?location=${dest.label}`)}
                className="inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/20 text-white text-sm font-medium rounded-full px-3.5 py-1.5 transition-all"
              >
                <span>{dest.emoji}</span>
                <span>{dest.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Scroll hint ──────────────────────────────────────────────────── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-6 h-9 rounded-full border-2 border-white/40 flex items-start justify-center p-1">
          <div className="w-1.5 h-2 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  )
}