import { Request, Response, NextFunction } from 'express'
import { createClerkClient } from '@clerk/backend'

const clerk = createClerkClient({
  secretKey: process.env.CLERK_SECRET_KEY,
})

// Extend Express Request to carry the verified Clerk user ID
declare global {
  namespace Express {
    interface Request {
      userId?: string        // Clerk user ID (sub claim)
      userEmail?: string
    }
  }
}

// ─── requireAuth ─────────────────────────────────────────────────────────────
// Blocks the request if no valid Clerk JWT is present.
// Usage: router.get('/protected', requireAuth, handler)
export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Missing or malformed Authorization header' })
      return
    }

    const token = authHeader.split(' ')[1]

    // Verify the token against Clerk's JWKS
    const payload = await clerk.verifyToken(token)

    req.userId = payload.sub
    next()
  } catch (err) {
    console.error('[auth.middleware] Token verification failed:', err)
    res.status(401).json({ error: 'Invalid or expired token' })
  }
}

// ─── optionalAuth ─────────────────────────────────────────────────────────────
// Attaches userId if token is present, but does NOT block unauthenticated
// requests. Useful for public routes that behave differently when logged in
// (e.g. showing a wishlisted heart on a property card).
export async function optionalAuth(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  try {
    const authHeader = req.headers.authorization
    if (authHeader?.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1]
      const payload = await clerk.verifyToken(token)
      req.userId = payload.sub
    }
  } catch {
    // Silently ignore invalid / missing tokens in optional mode
  }
  next()
}