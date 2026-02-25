import { Routes, Route } from 'react-router-dom'
import { useAuth } from '@clerk/clerk-react'

// ─── Layout ───────────────────────────────────────────────────────────────────
// import Layout from './components/layout/Layout'

// ─── Pages (uncomment as you build each phase) ────────────────────────────────
import LandingPage from './pages/Landingpage'
// import HomePage from './pages/HomePage'
// import PropertyPage from './pages/PropertyPage'
// import BookingPage from './pages/BookingPage'
// import BookingSuccessPage from './pages/BookingSuccessPage'
// import TripsPage from './pages/TripsPage'
// import WishlistPage from './pages/WishlistPage'
// import HostDashboard from './pages/HostDashboard'
// import CreateListing from './pages/CreateListing'
// import EditListing from './pages/EditListing'
// import ProfilePage from './pages/ProfilePage'
// import AdminDashboard from './pages/AdminDashboard'
// import NotFoundPage from './pages/NotFoundPage'

// ─── Route guards (add in Phase 1) ────────────────────────────────────────────
// import ProtectedRoute from './components/auth/ProtectedRoute'
// import AdminRoute from './components/auth/AdminRoute'

function App() {
  const { isLoaded } = useAuth()

  // Show nothing until Clerk has finished loading
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-rose-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-400 font-medium">Loading Flowbnb...</p>
        </div>
      </div>
    )
  }

  return (
    <Routes>
      {/* ── Public ─────────────────────────────────────────────────────── */}
      <Route path="/" element={<LandingPage />} />

      {/* Uncomment routes as you build each phase */}

      {/* ── Phase 3: Browse ─────────────────────────────────────────────── */}
      {/* <Route path="/homes" element={<Layout><HomePage /></Layout>} /> */}
      {/* <Route path="/properties/:id" element={<Layout><PropertyPage /></Layout>} /> */}

      {/* ── Phase 4: Booking ────────────────────────────────────────────── */}
      {/* <Route path="/book/:propertyId" element={<ProtectedRoute><Layout><BookingPage /></Layout></ProtectedRoute>} /> */}
      {/* <Route path="/booking/success" element={<ProtectedRoute><Layout><BookingSuccessPage /></Layout></ProtectedRoute>} /> */}
      {/* <Route path="/trips" element={<ProtectedRoute><Layout><TripsPage /></Layout></ProtectedRoute>} /> */}

      {/* ── Phase 8: Wishlist & Profile ──────────────────────────────────── */}
      {/* <Route path="/wishlists" element={<ProtectedRoute><Layout><WishlistPage /></Layout></ProtectedRoute>} /> */}
      {/* <Route path="/profile" element={<ProtectedRoute><Layout><ProfilePage /></Layout></ProtectedRoute>} /> */}

      {/* ── Host routes ─────────────────────────────────────────────────── */}
      {/* <Route path="/hosting" element={<ProtectedRoute><Layout><HostDashboard /></Layout></ProtectedRoute>} /> */}
      {/* <Route path="/hosting/listings/new" element={<ProtectedRoute><Layout><CreateListing /></Layout></ProtectedRoute>} /> */}
      {/* <Route path="/hosting/listings/:id/edit" element={<ProtectedRoute><Layout><EditListing /></Layout></ProtectedRoute>} /> */}

      {/* ── Admin routes ────────────────────────────────────────────────── */}
      {/* <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} /> */}

      {/* ── 404 ─────────────────────────────────────────────────────────── */}
      {/* <Route path="*" element={<NotFoundPage />} /> */}
    </Routes>
  )
}

export default App