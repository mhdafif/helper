import { eq, sql } from 'drizzle-orm'

import { getDb } from '@/server/db/client'
import { shortLinks } from '@/server/db/schema'

import type {
  CreateShortLinkInput,
  ShortLink,
  ShortLinkRepository,
} from './shortener.types'

export const shortLinkRepository: ShortLinkRepository & {
  incrementClicks(code: string): Promise<void>
} = {
  async findByCode(code: string) {
    const [row] = await getDb()
      .select()
      .from(shortLinks)
      .where(eq(shortLinks.code, code))
      .limit(1)

    return row ? mapShortLink(row) : null
  },
  async create(input: CreateShortLinkInput) {
    const [row] = await getDb()
      .insert(shortLinks)
      .values({
        code: input.code,
        targetUrl: input.targetUrl,
        expiresAt: input.expiresAt ?? null,
      })
      .returning()

    if (!row) {
      throw new Error('Short link was not created.')
    }

    return mapShortLink(row)
  },
  async incrementClicks(code: string) {
    await getDb()
      .update(shortLinks)
      .set({ clickCount: sql`${shortLinks.clickCount} + 1` })
      .where(eq(shortLinks.code, code))
  },
}

function mapShortLink(row: typeof shortLinks.$inferSelect): ShortLink {
  return {
    id: row.id,
    code: row.code,
    targetUrl: row.targetUrl,
    createdAt: row.createdAt,
    expiresAt: row.expiresAt,
    clickCount: row.clickCount,
  }
}
