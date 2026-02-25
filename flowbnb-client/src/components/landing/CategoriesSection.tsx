import { useNavigate } from 'react-router-dom'

const CATEGORIES = [
  { id: 'trending',      label: 'Trending',      emoji: '🔥', desc: 'Most popular right now' },
  { id: 'beach',         label: 'Beach',          emoji: '🏖️', desc: 'Close to water' },
  { id: 'mountains',     label: 'Mountains',      emoji: '⛰️', desc: 'High altitude escapes' },
  { id: 'cabins',        label: 'Cabins',         emoji: '🪵', desc: 'Cozy log getaways' },
  { id: 'castles',       label: 'Castles',        emoji: '🏰', desc: 'Noble stays' },
  { id: 'camping',       label: 'Camping',        emoji: '⛺', desc: 'Back to nature' },
  { id: 'amazing_views', label: 'Amazing views',  emoji: '🌅', desc: 'Stunning vistas' },
  { id: 'pools',         label: 'Pools',          emoji: '🏊', desc: 'Private pool included' },
  { id: 'farms',         label: 'Farms',          emoji: '🌾', desc: 'Rural escapes' },
  { id: 'cities',        label: 'Cities',         emoji: '🏙️', desc: 'Urban adventures' },
]

export default function CategoriesSection() {
  const navigate = useNavigate()

  return (
    <section className="py-16 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Explore by type
          </h2>
          <p className="text-gray-500 text-lg">
            From beachside cottages to mountaintop retreats
          </p>
        </div>

        {/* Scrollable pill row */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigate(`/homes?category=${cat.id}`)}
              className="
                group flex-shrink-0 flex flex-col items-center gap-2
                bg-white hover:bg-brand-50 border border-gray-200 hover:border-brand-300
                rounded-2xl px-5 py-4 w-28 sm:w-auto sm:min-w-[7rem]
                transition-all duration-200 hover:shadow-card hover:-translate-y-0.5
                cursor-pointer
              "
            >
              <span className="text-3xl leading-none group-hover:scale-110 transition-transform duration-200">
                {cat.emoji}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-gray-700 group-hover:text-brand-600 text-center leading-tight">
                {cat.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}