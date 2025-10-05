import { TransactionTypes } from '../transaction.schema'

export class CreateTransactionDto {
  description: string
  amount: number
  type: TransactionTypes
  category: 'food' | 'transport' | 'entertainment' | 'other'
  date?: Date
}
