import { Link } from 'react-router-dom'
import { Globe } from 'lucide-react'

const footerLinks = {
  Support: [
    { label: 'Help Center', href: '#' },
    { label: 'AirCover', href: '#' },
    { label: 'Anti-discrimination', href: '#' },
    { label: 'Disability support', href: '#' },
    { label: 'Cancellation options', href: '#' },
  ],
  Hosting: [
    { label: 'Flowbnb your home', href: '/hosting' },
    { label: 'AirCover for Hosts', href: '#' },
    { label: 'Hosting resources', href: '#' },
    { label: 'Community forum', href: '#' },
    { label: 'Hosting responsibly', href: '#' },
  ],
  Flowbnb: [
    { label: 'Newsroom', href: '#' },
    { label: 'New features', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Investors', href: '#' },
    { label: 'Gift cards', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      {/* ── Link columns ─────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-4">
                {section}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-gray-600 hover:text-gray-900 hover:underline transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom bar ───────────────────────────────────────────────────── */}
      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 text-sm text-gray-500">
            <span>© {new Date().getFullYear()} Flowbnb, Inc.</span>
            <span className="hidden sm:inline">·</span>
            <Link to="#" className="hover:underline">Privacy</Link>
            <span>·</span>
            <Link to="#" className="hover:underline">Terms</Link>
            <span>·</span>
            <Link to="#" className="hover:underline">Sitemap</Link>
            <span>·</span>
            <Link to="#" className="hover:underline">Company details</Link>
          </div>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
              <Globe size={16} />
              <span>English (US)</span>
            </button>
            <span className="text-sm font-medium text-gray-700">$ USD</span>
          </div>
        </div>
      </div>
    </footer>
  )
}