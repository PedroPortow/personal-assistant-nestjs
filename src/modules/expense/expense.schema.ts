import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument, Types } from 'mongoose'
import { User } from '../user/user.schema'

export type ExpenseDocument = HydratedDocument<Expense>

@Schema()
export class Expense {
  @Prop({ type: Types.ObjectId })
  _id: Types.ObjectId

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  user_uuid: Types.ObjectId

  @Prop({ required: true })
  description: string

  @Prop({ required: false })
  date: Date

  @Prop({ required: true })
  amount: number

  @Prop({ required: false })
  type: string

  @Prop()
  createdAt: Date

  @Prop()
  updatedAt: Date
}

export const ExpenseSchema = SchemaFactory.createForClass(Expense)
