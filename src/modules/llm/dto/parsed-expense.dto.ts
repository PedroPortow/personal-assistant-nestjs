import { TransactionTypes } from 'src/modules/transaction/transaction.schema'
import { z } from 'zod'

export const ParsedExpenseSchema = z.object({
  description: z.string().describe('A brief description of the expense'),
  amount: z.number().describe('The amount spent in the currency mentioned or USD'),
  date: z.string().optional().describe('The date of the expense in ISO format, if mentioned'),
  category: z.enum(['food', 'transport', 'entertainment', 'other']).describe('The expense category (e.g., food, transport, entertainment, other)'),
  type: z.enum(Object.values(TransactionTypes) as [string, ...string[]]).describe('The type of expense (expense or income)')
})

export type ParsedExpenseDto = z.infer<typeof ParsedExpenseSchema>
