import { z } from 'zod'

export const createShortLinkSchema = z.object({
  targetUrl: z.string().trim().min(1).max(2048),
})

export type CreateShortLinkForm = z.infer<typeof createShortLinkSchema>
