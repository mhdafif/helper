export type Tool = {
  id: string
  name: string
  description: string
  path: string
  category: string
  tags: Array<string>
}

export const tools: Array<Tool> = [
  {
    id: 'qr-generator',
    name: 'QR Code Generator',
    description: 'Convert text or URLs into QR codes.',
    path: '/qr',
    category: 'Generator',
    tags: ['qr', 'text', 'url'],
  },
  {
    id: 'qr-scanner',
    name: 'QR Scanner',
    description: 'Scan QR codes from camera or image.',
    path: '/qr',
    category: 'Scanner',
    tags: ['qr', 'camera', 'image'],
  },
  {
    id: 'url-shortener',
    name: 'URL Shortener',
    description: 'Create short, shareable links from long URLs.',
    path: '/shortener',
    category: 'Link',
    tags: ['url', 'link', 'shortener'],
  },
  {
    id: 'json-formatter',
    name: 'JSON Formatter',
    description: 'Format and validate JSON.',
    path: '/',
    category: 'Formatter',
    tags: ['json', 'validator', 'developer'],
  },
  {
    id: 'base64-tools',
    name: 'Base64 Tools',
    description: 'Encode and decode Base64 text.',
    path: '/',
    category: 'Encoder',
    tags: ['base64', 'text', 'decoder'],
  },
]

export function filterTools(query: string) {
  const normalizedQuery = query.trim().toLowerCase()

  if (!normalizedQuery) {
    return tools
  }

  return tools.filter((tool) => {
    const searchableText = [
      tool.name,
      tool.description,
      tool.category,
      ...tool.tags,
    ]
      .join(' ')
      .toLowerCase()

    return searchableText.includes(normalizedQuery)
  })
}
