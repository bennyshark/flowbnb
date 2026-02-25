import { Request, Response } from 'express'
import { eq } from 'drizzle-orm'
import { Webhook } from 'svix'
import { db } from '../db'
import { users } from '../db/schema'

// ─── POST /api/auth/sync ──────────────────────────────────────────────────────
// Called by the frontend once after every sign-in.
// Upserts the Clerk user into our own DB so we can store roles, etc.
export async function syncUser(req: Request, res: Response) {
  try {
    const { userId } = req
    if (!userId) { res.status(401).json({ error: 'Unauthorized' }); return }

    const { email, firstName, lastName, avatarUrl } = req.body as {
      email: string
      firstName?: string
      lastName?: string
      avatarUrl?: string
    }

    if (!email) { res.status(400).json({ error: 'email is required' }); return }

    const [user] = await db
      .insert(users)
      .values({ id: userId, clerkId: userId, email, firstName, lastName, avatarUrl })
      .onConflictDoUpdate({
        target: users.clerkId,
        set: { email, firstName, lastName, avatarUrl, updatedAt: new Date() },
      })
      .returning()

    res.status(200).json({ user })
  } catch (err) {
    console.error('[auth] syncUser:', err)
    res.status(500).json({ error: 'Failed to sync user' })
  }
}

// ─── GET /api/auth/me ─────────────────────────────────────────────────────────
// Returns the current user's DB record (role, isVerifiedHost, etc.)
export async function getMe(req: Request, res: Response) {
  try {
    const { userId } = req
    if (!userId) { res.status(401).json({ error: 'Unauthorized' }); return }

    const user = await db.query.users.findFirst({
      where: eq(users.clerkId, userId),
    })

    if (!user) { res.status(404).json({ error: 'User not found. Please sign in again.' }); return }

    // ── Uncomment once migration 0002 adds isBanned column ──────────────────
    // if (user.isBanned) { res.status(403).json({ error: 'Your account has been suspended.' }); return }

    res.status(200).json({ user })
  } catch (err) {
    console.error('[auth] getMe:', err)
    res.status(500).json({ error: 'Failed to fetch user' })
  }
}

// ─── POST /api/webhooks/clerk ─────────────────────────────────────────────────
// Clerk calls this on user.created / user.updated / user.deleted.
// Register in: Clerk Dashboard → Webhooks → Add Endpoint
// URL: https://your-server.onrender.com/api/webhooks/clerk
export async function clerkWebhook(req: Request, res: Response) {
  const webhookSecret = process.env.CLERK_WEBHOOK_SECRET
  if (!webhookSecret) {
    console.error('[webhook] CLERK_WEBHOOK_SECRET not set')
    res.status(500).json({ error: 'Webhook secret not configured' })
    return
  }

  const svix_id        = req.headers['svix-id'] as string
  const svix_timestamp = req.headers['svix-timestamp'] as string
  const svix_signature = req.headers['svix-signature'] as string

  if (!svix_id || !svix_timestamp || !svix_signature) {
    res.status(400).json({ error: 'Missing svix headers' }); return
  }

  let payload: Record<string, unknown>
  try {
    const wh = new Webhook(webhookSecret)
    payload = wh.verify(JSON.stringify(req.body), {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    }) as Record<string, unknown>
  } catch {
    res.status(400).json({ error: 'Invalid webhook signature' }); return
  }

  const eventType = payload.type as string
  const data = payload.data as {
    id: string
    email_addresses: { email_address: string; id: string }[]
    primary_email_address_id: string
    first_name: string | null
    last_name: string | null
    image_url: string | null
  }

  try {
    if (eventType === 'user.created' || eventType === 'user.updated') {
      const primaryEmail = data.email_addresses.find(
        (e) => e.id === data.primary_email_address_id
      )
      if (!primaryEmail) { res.status(400).json({ error: 'No primary email' }); return }

      await db
        .insert(users)
        .values({
          id: data.id,
          clerkId: data.id,
          email: primaryEmail.email_address,
          firstName: data.first_name,
          lastName: data.last_name,
          avatarUrl: data.image_url,
        })
        .onConflictDoUpdate({
          target: users.clerkId,
          set: {
            email: primaryEmail.email_address,
            firstName: data.first_name,
            lastName: data.last_name,
            avatarUrl: data.image_url,
            updatedAt: new Date(),
          },
        })

      console.log(`[webhook] ${eventType}: synced user ${data.id}`)
    }

    if (eventType === 'user.deleted') {
      await db.delete(users).where(eq(users.clerkId, data.id))
      console.log(`[webhook] user.deleted: removed ${data.id}`)
    }

    res.status(200).json({ received: true })
  } catch (err) {
    console.error('[webhook] DB error:', err)
    res.status(500).json({ error: 'Webhook processing failed' })
  }
}