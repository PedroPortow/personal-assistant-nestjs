import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument, Types } from 'mongoose'

export type TransactionDocument = HydratedDocument<Transaction>

export enum TransactionTypes {
  expense = 'expense',
  income = 'income'
}

@Schema()
export class Transaction {
  @Prop({ type: Types.ObjectId })
  _id: Types.ObjectId

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  user_uuid: Types.ObjectId

  @Prop({ enum: TransactionTypes, required: true })
  type: TransactionTypes

  @Prop({ required: true, min: 0.01 })
  amount: number

  @Prop({ required: true })
  description: string

  /** @todo: categoria vai ser required? usuario devia criar suas categorias */
  @Prop({ enum: ['food', 'transport', 'entertainment', 'other'], required: true })
  category: string

  // @Prop({ required: false, default: new Date() })
  @Prop()
  date: Date

  @Prop()
  createdAt: Date

  @Prop()
  updatedAt: Date
}

export const TransactionSchema = SchemaFactory.createForClass(Transaction)
