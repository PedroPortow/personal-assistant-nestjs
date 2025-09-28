import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { ExpensesService } from './expense.service'
import { ExpensesController } from './expense.controller'
import { Expense, ExpenseSchema } from './expense.schema'

@Module({
  imports: [MongooseModule.forFeature([{ name: Expense.name, schema: ExpenseSchema }])],
  controllers: [ExpensesController],
  providers: [ExpensesService],
  exports: [ExpensesService] // Exportar se precisar em outros módulos
})
export class ExpensesModule {}
