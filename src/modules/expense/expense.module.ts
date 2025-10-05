import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { ExpensesService } from './expense.service'
import { ExpensesController } from './expense.controller'
import { Expense, ExpenseSchema } from './expense.schema'
import { LLMModule } from '../llm/llm.module'

@Module({
  imports: [MongooseModule.forFeature([{ name: Expense.name, schema: ExpenseSchema }]), LLMModule],
  controllers: [ExpensesController],
  providers: [ExpensesService],
  exports: [ExpensesService]
})
export class ExpensesModule {}
