import { describe, expect, test } from 'vitest'

import { createShortLink } from './shortener.service'

describe('createShortLink', () => {
  test('validates the target URL and stores a generated short link', async () => {
    const created = await createShortLink({
      targetUrl: 'https://example.com/article',
      createCode: () => 'abc123',
      repository: {
        async findByCode() {
          return null
        },
        async create(input) {
          return {
            id: 'link-1',
            code: input.code,
            targetUrl: input.targetUrl,
            createdAt: new Date('2026-05-20T00:00:00.000Z'),
            expiresAt: null,
            clickCount: 0,
          }
        },
      },
    })

    expect(created.code).toBe('abc123')
    expect(created.targetUrl).toBe('https://example.com/article')
  })

  test('rejects unsafe target URLs before storing', async () => {
    await expect(
      createShortLink({
        targetUrl: 'http://localhost:3000/admin',
        createCode: () => 'abc123',
        repository: {
          async findByCode() {
            return null
          },
          async create() {
            throw new Error('repository should not be called')
          },
        },
      }),
    ).rejects.toThrow('Only public http and https URLs are allowed')
  })
})
