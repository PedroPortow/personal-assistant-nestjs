import { z } from 'zod'

export const ParsedExpenseSchema = z.object({
  description: z.string().describe('A brief description of the expense'),
  amount: z.number().describe('The amount spent in the currency mentioned or USD'),
  date: z.string().optional().describe('The date of the expense in ISO format, if mentioned'),
  type: z.string().optional().describe('The category or type of expense (e.g., food, transport, entertainment)')
})

export type ParsedExpenseDto = z.infer<typeof ParsedExpenseSchema>
