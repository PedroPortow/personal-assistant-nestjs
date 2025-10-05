import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { TransactionService } from './transaction.service'
import { TransactionController } from './transaction.controller'
import { Transaction, TransactionSchema } from './transaction.schema'
import { LLMModule } from '../llm/llm.module'

@Module({
  imports: [MongooseModule.forFeature([{ name: Transaction.name, schema: TransactionSchema }]), LLMModule],
  controllers: [TransactionController],
  providers: [TransactionService],
  exports: [TransactionService]
})
export class TransactionModule {}
