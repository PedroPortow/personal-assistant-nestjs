export class UpdateTransactionDto {
  description?: string
  amount?: number
  type?: 'expense' | 'income'
  category?: 'food' | 'transport' | 'entertainment' | 'other'
  date?: Date
}
