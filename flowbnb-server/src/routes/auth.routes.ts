import { Router } from 'express'
import { syncUser, getMe, clerkWebhook } from '../controllers/auth.controller'
import { requireAuth } from '../middleware/auth.middleware'

const router = Router()

// POST /api/auth/sync  — upsert user after Clerk sign-in (call from frontend)
router.post('/sync', requireAuth, syncUser)

// GET  /api/auth/me    — get current user's DB record
router.get('/me', requireAuth, getMe)

// POST /api/webhooks/clerk — Clerk webhook (NO auth middleware — uses svix sig)
// Note: this is mounted at /api/webhooks/clerk in index.ts
router.post('/clerk', clerkWebhook)

export default router