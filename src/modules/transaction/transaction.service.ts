import { Model, Types } from 'mongoose'
import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Transaction, TransactionDocument } from './transaction.schema'
import { CreateTransactionDto, UpdateTransactionDto } from './dto'

@Injectable()
export class TransactionService {
  constructor(@InjectModel(Transaction.name) private transactionModel: Model<TransactionDocument>) {}

  async create(userId: Types.ObjectId, dto: CreateTransactionDto): Promise<TransactionDocument> {
    const created = new this.transactionModel({ _id: new Types.ObjectId(), user_uuid: userId, ...dto })

    return created.save()
  }

  async findAllByUser(userId: Types.ObjectId): Promise<TransactionDocument[]> {
    return this.transactionModel.find({ user_uuid: userId }).exec()
  }

  async findOne(id: string, userId: Types.ObjectId): Promise<TransactionDocument> {
    const expense = await this.transactionModel.findOne({ _id: id, user_uuid: userId }).exec()

    if (!expense) {
      throw new NotFoundException('Transaction not found')
    }

    return expense
  }

  async update(id: string, userId: Types.ObjectId, dto: UpdateTransactionDto): Promise<TransactionDocument> {
    const expense = await this.transactionModel.findOneAndUpdate({ _id: id, user_uuid: userId }, dto, { new: true }).exec()

    if (!expense) {
      throw new NotFoundException('Transaction not found')
    }

    return expense
  }

  async delete(id: string, userId: Types.ObjectId): Promise<TransactionDocument> {
    const expense = await this.transactionModel.findOneAndDelete({ _id: id, user_uuid: userId }).exec()

    if (!expense) {
      throw new NotFoundException('Transaction not found')
    }

    return expense
  }
}
