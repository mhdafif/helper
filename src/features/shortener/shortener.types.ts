export type ShortLink = {
  id: string
  code: string
  targetUrl: string
  createdAt: Date
  expiresAt: Date | null
  clickCount: number
}

export type CreateShortLinkInput = {
  code: string
  targetUrl: string
  expiresAt?: Date | null
}

export type ShortLinkRepository = {
  findByCode(code: string): Promise<ShortLink | null>
  create(input: CreateShortLinkInput): Promise<ShortLink>
}
