import { z } from 'zod'

export const getProductsInputSchema = z.object({
  category: z.string().trim().min(1).optional(),
  page: z.number().int().min(1).default(1),
  pageSize: z.number().int().min(1).max(20).default(12),
})

export type GetProductsInput = z.input<typeof getProductsInputSchema>
export type GetProductsParams = z.output<typeof getProductsInputSchema>
