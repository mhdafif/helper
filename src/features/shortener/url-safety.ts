import { z } from 'zod'

const unsafeHostnames = new Set(['localhost', '0.0.0.0'])

const urlSchema = z.string().trim().min(1).max(2048).url()

export function validatePublicHttpUrl(input: string) {
  const parsed = urlSchema.safeParse(input)

  if (!parsed.success) {
    return { success: false as const, error: 'Enter a valid URL.' }
  }

  const url = new URL(parsed.data)

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    return {
      success: false as const,
      error: 'Only public http and https URLs are allowed.',
    }
  }

  const hostname = url.hostname.toLowerCase()

  if (unsafeHostnames.has(hostname) || isPrivateIpv4(hostname)) {
    return {
      success: false as const,
      error: 'Only public http and https URLs are allowed.',
    }
  }

  return { success: true as const, url: url.toString() }
}

function isPrivateIpv4(hostname: string) {
  const parts = hostname.split('.').map((part) => Number(part))

  if (parts.length !== 4 || parts.some((part) => !Number.isInteger(part))) {
    return false
  }

  const [first = 0, second = 0] = parts

  return (
    first === 10 ||
    first === 127 ||
    (first === 172 && second >= 16 && second <= 31) ||
    (first === 192 && second === 168)
  )
}
