import { createShortCode } from './short-code'
import type { ShortLinkRepository } from './shortener.types'
import { validatePublicHttpUrl } from './url-safety'

type CreateShortLinkOptions = {
  targetUrl: string
  repository: ShortLinkRepository
  createCode?: () => string
}

export async function createShortLink({
  targetUrl,
  repository,
  createCode = createShortCode,
}: CreateShortLinkOptions) {
  const validation = validatePublicHttpUrl(targetUrl)

  if (!validation.success) {
    throw new Error(validation.error)
  }

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const code = createCode()
    const existing = await repository.findByCode(code)

    if (!existing) {
      return repository.create({ code, targetUrl: validation.url })
    }
  }

  throw new Error('Could not create a unique short link. Try again.')
}
