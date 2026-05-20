import { integer, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

export const shortLinks = pgTable('short_links', {
  id: uuid('id').defaultRandom().primaryKey(),
  code: text('code').notNull().unique(),
  targetUrl: text('target_url').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  expiresAt: timestamp('expires_at', { withTimezone: true }),
  clickCount: integer('click_count').default(0).notNull(),
})
