import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from '@clerk/clerk-react'
import { Menu, X, Globe, Search } from 'lucide-react'

export default function Navbar() {
  const { isSignedIn, user } = useUser()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const isLanding = location.pathname === '/'

  // Add shadow + white bg once user scrolls down
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled || !isLanding
          ? 'bg-white border-b border-gray-100 shadow-sm'
          : 'bg-transparent'}
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* ── Logo ───────────────────────────────────────────────────── */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-9 h-9 bg-brand-500 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg leading-none">f</span>
            </div>
            <span
              className={`
                text-xl font-bold tracking-tight hidden sm:block transition-colors
                ${scrolled || !isLanding ? 'text-brand-500' : 'text-brand-500'}
              `}
            >
              flowbnb
            </span>
          </Link>

          {/* ── Center search pill (hidden on landing hero) ────────────── */}
          {!isLanding && (
            <button className="hidden md:flex items-center gap-3 border border-gray-200 rounded-full px-4 py-2 shadow-sm hover:shadow-md transition-shadow text-sm font-medium text-gray-700">
              <Search size={15} className="text-gray-500" />
              <span>Anywhere</span>
              <span className="text-gray-300">|</span>
              <span>Any week</span>
              <span className="text-gray-300">|</span>
              <span className="text-gray-400">Add guests</span>
            </button>
          )}

          {/* ── Right side ─────────────────────────────────────────────── */}
          <div className="flex items-center gap-1">
            {/* Become a host link */}
            <Link
              to="/hosting"
              className={`
                hidden md:block text-sm font-medium px-4 py-2 rounded-full
                hover:bg-gray-100 transition-colors
                ${scrolled || !isLanding ? 'text-gray-700' : 'text-gray-800'}
              `}
            >
              Become a Host
            </Link>

            {/* Language globe */}
            <button className={`
              hidden md:flex items-center justify-center w-10 h-10 rounded-full
              hover:bg-gray-100 transition-colors
              ${scrolled || !isLanding ? 'text-gray-700' : 'text-gray-800'}
            `}>
              <Globe size={18} />
            </button>

            {/* Auth section */}
            {isSignedIn ? (
              <div className="flex items-center gap-2 ml-1">
                <span className="hidden md:block text-sm text-gray-600 font-medium">
                  {user.firstName}
                </span>
                <UserButton
                  afterSignOutUrl="/"
                  appearance={{
                    elements: {
                      avatarBox: 'w-9 h-9 ring-2 ring-brand-500 ring-offset-1',
                    },
                  }}
                />
              </div>
            ) : (
              <div className="flex items-center gap-1 ml-1">
                <SignInButton mode="modal">
                  <button className="text-sm font-semibold text-gray-700 px-4 py-2 rounded-full hover:bg-gray-100 transition-colors">
                    Log in
                  </button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <button className="text-sm font-semibold text-white bg-brand-500 hover:bg-brand-600 px-4 py-2 rounded-full transition-colors">
                    Sign up
                  </button>
                </SignUpButton>
              </div>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden ml-2 p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-700"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile dropdown menu ──────────────────────────────────────────── */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-4 shadow-lg animate-slide-up">
          <nav className="flex flex-col gap-1 pt-2">
            <Link
              to="/homes"
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Find a place
            </Link>
            <Link
              to="/hosting"
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Become a Host
            </Link>
            {isSignedIn && (
              <>
                <Link
                  to="/trips"
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  My Trips
                </Link>
                <Link
                  to="/wishlists"
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Wishlists
                </Link>
              </>
            )}
            {!isSignedIn && (
              <div className="flex gap-2 pt-2 border-t border-gray-100 mt-1">
                <SignInButton mode="modal">
                  <button
                    onClick={() => setMenuOpen(false)}
                    className="flex-1 py-2.5 text-sm font-semibold border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    Log in
                  </button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <button
                    onClick={() => setMenuOpen(false)}
                    className="flex-1 py-2.5 text-sm font-semibold bg-brand-500 text-white rounded-xl hover:bg-brand-600 transition-colors"
                  >
                    Sign up
                  </button>
                </SignUpButton>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}