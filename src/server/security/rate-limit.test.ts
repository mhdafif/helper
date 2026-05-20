import { describe, expect, test } from 'vitest'

import { createRateLimiter } from './rate-limit'

describe('createRateLimiter', () => {
  test('allows requests within the window limit', () => {
    const limiter = createRateLimiter({ limit: 2, windowMs: 1000 })

    expect(limiter.check('1.1.1.1', 0).allowed).toBe(true)
    expect(limiter.check('1.1.1.1', 100).allowed).toBe(true)
  })

  test('blocks requests above the window limit', () => {
    const limiter = createRateLimiter({ limit: 2, windowMs: 1000 })

    limiter.check('1.1.1.1', 0)
    limiter.check('1.1.1.1', 100)

    const result = limiter.check('1.1.1.1', 200)

    expect(result.allowed).toBe(false)
    expect(result.retryAfterMs).toBe(800)
  })

  test('resets after the window expires', () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000 })

    expect(limiter.check('1.1.1.1', 0).allowed).toBe(true)
    expect(limiter.check('1.1.1.1', 100).allowed).toBe(false)
    expect(limiter.check('1.1.1.1', 1000).allowed).toBe(true)
  })
})
