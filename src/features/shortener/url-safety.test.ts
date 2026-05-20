import { describe, expect, test } from 'vitest'

import { validatePublicHttpUrl } from './url-safety'

describe('validatePublicHttpUrl', () => {
  test('accepts public http and https URLs', () => {
    expect(validatePublicHttpUrl('https://example.com/path').success).toBe(true)
    expect(validatePublicHttpUrl('http://example.com').success).toBe(true)
  })

  test('rejects non-http schemes', () => {
    expect(validatePublicHttpUrl('javascript:alert(1)').success).toBe(false)
    expect(validatePublicHttpUrl('file:///etc/passwd').success).toBe(false)
  })

  test('rejects localhost and private network hosts', () => {
    expect(validatePublicHttpUrl('http://localhost:3000').success).toBe(false)
    expect(validatePublicHttpUrl('http://127.0.0.1:3000').success).toBe(false)
    expect(validatePublicHttpUrl('http://10.1.2.3').success).toBe(false)
    expect(validatePublicHttpUrl('http://172.16.2.3').success).toBe(false)
    expect(validatePublicHttpUrl('http://192.168.1.10').success).toBe(false)
  })
})
