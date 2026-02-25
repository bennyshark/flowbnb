import { pgTable, text, timestamp, pgEnum, boolean } from 'drizzle-orm/pg-core'

// ─── Enums ────────────────────────────────────────────────────────────────────
export const roleEnum = pgEnum('role', ['guest', 'host', 'admin'])

export const users = pgTable('users', {
  id: text('id').primaryKey(),                    // = Clerk user ID
  clerkId: text('clerk_id').unique().notNull(),
  email: text('email').unique().notNull(),
  firstName: text('first_name'),
  lastName: text('last_name'),
  avatarUrl: text('avatar_url'),
  role: roleEnum('role').default('guest').notNull(),
  isVerifiedHost: boolean('is_verified_host').default(false),
  bio: text('bio'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
  // ── 0002 columns (added via ALTER TABLE — run: npm run db:generate then db:migrate) ──
  isBanned: boolean('is_banned').default(false),
  phoneNumber: text('phone_number'),
})

export type User = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert