type RateLimiterOptions = {
  limit: number
  windowMs: number
}

type RateLimitEntry = {
  count: number
  resetAt: number
}

export function createRateLimiter({ limit, windowMs }: RateLimiterOptions) {
  const entries = new Map<string, RateLimitEntry>()

  return {
    check(key: string, now = Date.now()) {
      const existing = entries.get(key)

      if (!existing || now >= existing.resetAt) {
        entries.set(key, { count: 1, resetAt: now + windowMs })
        return { allowed: true as const, retryAfterMs: 0 }
      }

      if (existing.count >= limit) {
        return {
          allowed: false as const,
          retryAfterMs: existing.resetAt - now,
        }
      }

      existing.count += 1
      return { allowed: true as const, retryAfterMs: 0 }
    },
  }
}

export const shortenerRateLimiter = createRateLimiter({
  limit: 20,
  windowMs: 60 * 60 * 1000,
})
