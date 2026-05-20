import { describe, expect, test } from 'vitest'

import { createShortCode } from './short-code'

describe('createShortCode', () => {
  test('creates a url-safe code with the requested length', () => {
    const code = createShortCode(() => 0.1, 8)

    expect(code).toHaveLength(8)
    expect(code).toMatch(/^[A-Za-z0-9]+$/)
  })

  test('uses different random values for different characters', () => {
    let value = 0
    const code = createShortCode(() => {
      value += 0.01
      return value
    }, 4)

    expect(new Set(code).size).toBeGreaterThan(1)
  })
})
