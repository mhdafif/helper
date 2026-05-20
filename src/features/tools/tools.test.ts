import { describe, expect, test } from 'vitest'

import { filterTools, tools } from './tools'

describe('tools registry search', () => {
  test('includes the agreed initial helper tools', () => {
    expect(tools.map((tool) => tool.id)).toEqual([
      'qr-generator',
      'qr-scanner',
      'url-shortener',
      'json-formatter',
      'base64-tools',
    ])
  })

  test('filters tools by name, description, category, and tags', () => {
    expect(filterTools('qr').map((tool) => tool.id)).toEqual([
      'qr-generator',
      'qr-scanner',
    ])
    expect(filterTools('validate').map((tool) => tool.id)).toEqual([
      'json-formatter',
    ])
    expect(filterTools('decoder').map((tool) => tool.id)).toEqual([
      'base64-tools',
    ])
  })

  test('returns every tool for blank search', () => {
    expect(filterTools('   ')).toEqual(tools)
  })
})
