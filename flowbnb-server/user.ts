import {
    pgTable,
    text,
    timestamp,
    pgEnum,
    boolean,
  } from 'drizzle-orm/pg-core'
  
  // ─── Enums ────────────────────────────────────────────────────────────────────
  export const roleEnum = pgEnum('role', ['guest', 'host', 'admin'])
  
  // ─── Users table ──────────────────────────────────────────────────────────────
  export const users = pgTable('users', {
    id: text('id').primaryKey(),                         // = Clerk user ID
    clerkId: text('clerk_id').unique().notNull(),
    email: text('email').unique().notNull(),
    firstName: text('first_name'),
    lastName: text('last_name'),
    avatarUrl: text('avatar_url'),
    role: roleEnum('role').default('guest').notNull(),
    isVerifiedHost: boolean('is_verified_host').default(false).notNull(),
    isBanned: boolean('is_banned').default(false).notNull(),
    bio: text('bio'),
    phoneNumber: text('phone_number'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  })
  
  // ─── TypeScript types (inferred from schema) ──────────────────────────────────
  export type User = typeof users.$inferSelect
  export type NewUser = typeof users.$inferInsert