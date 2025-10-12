import { z } from 'zod'

export const IntentSchema = z.object({
  intent: z.enum(['create_transaction', 'list_transactions', 'update_transaction', 'delete_transaction', 'unknown']),
  confidence: z.coerce.number().min(0).max(1).default(0.5),
  entities: z.object({
    description: z.string().optional(),
    amount: z.number().optional(),
    type: z.enum(['income', 'expense']).optional(),
    category: z.string().optional(),
    date: z.string().optional(),
    transactionId: z.string().optional()
  }).optional()
})

export type IntentDto = z.infer<typeof IntentSchema>
