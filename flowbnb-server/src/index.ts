import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 8080

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(helmet())
app.use(morgan('dev'))
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
)

// NOTE: Stripe webhooks need raw body — mount BEFORE express.json()
app.use(
  '/api/webhooks/stripe',
  express.raw({ type: 'application/json' })
)

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// ─── Health check ─────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', app: 'flowbnb-server', timestamp: new Date().toISOString() })
})

// ─── API Routes (uncomment as you build each phase) ───────────────────────────
// import authRoutes from './routes/auth.routes'
// import propertyRoutes from './routes/properties.routes'
// import bookingRoutes from './routes/bookings.routes'
// import paymentRoutes from './routes/payments.routes'
// import reviewRoutes from './routes/reviews.routes'
// import userRoutes from './routes/users.routes'
// import adminRoutes from './routes/admin.routes'
// import searchRoutes from './routes/search.routes'
// import wishlistRoutes from './routes/wishlist.routes'
// import notificationRoutes from './routes/notifications.routes'
// import organizationRoutes from './routes/organizations.routes'

// app.use('/api/auth', authRoutes)
// app.use('/api/properties', propertyRoutes)
// app.use('/api/bookings', bookingRoutes)
// app.use('/api/payments', paymentRoutes)
// app.use('/api/reviews', reviewRoutes)
// app.use('/api/users', userRoutes)
// app.use('/api/admin', adminRoutes)
// app.use('/api/search', searchRoutes)
// app.use('/api/wishlist', wishlistRoutes)
// app.use('/api/notifications', notificationRoutes)
// app.use('/api/organizations', organizationRoutes)

// ─── 404 Handler ──────────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('[Error]', err.message)
  res.status(500).json({
    error: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
  })
})

// ─── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🏠 Flowbnb server running on http://localhost:${PORT}`)
  console.log(`📦 Environment: ${process.env.NODE_ENV || 'development'}`)
})

export default app