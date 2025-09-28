import { Model, Types } from 'mongoose'
import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Expense, ExpenseDocument } from './expense.schema'
import { CreateExpenseDto, UpdateExpenseDto } from './dto/index.js'

@Injectable()
export class ExpensesService {
  constructor(@InjectModel(Expense.name) private expenseModel: Model<ExpenseDocument>) {}

  async create(userId: Types.ObjectId, dto: CreateExpenseDto): Promise<ExpenseDocument> {
    const created = new this.expenseModel({
      _id: new Types.ObjectId(),
      user_uuid: userId,
      ...dto
    })

    return created.save()
  }

  async findAllByUser(userId: Types.ObjectId): Promise<ExpenseDocument[]> {
    return this.expenseModel.find({ user_uuid: userId }).exec()
  }

  async findOne(id: string, userId: Types.ObjectId): Promise<ExpenseDocument> {
    const expense = await this.expenseModel.findOne({ _id: id, user_uuid: userId }).exec()

    if (!expense) {
      throw new NotFoundException('Expense not found')
    }

    return expense
  }

  async update(id: string, userId: Types.ObjectId, dto: UpdateExpenseDto): Promise<ExpenseDocument> {
    const expense = await this.expenseModel.findOneAndUpdate({ _id: id, user_uuid: userId }, dto, { new: true }).exec()

    if (!expense) {
      throw new NotFoundException('Expense not found')
    }

    return expense
  }

  async delete(id: string, userId: Types.ObjectId): Promise<ExpenseDocument> {
    const expense = await this.expenseModel.findOneAndDelete({ _id: id, user_uuid: userId }).exec()

    if (!expense) {
      throw new NotFoundException('Expense not found')
    }

    return expense
  }
}
