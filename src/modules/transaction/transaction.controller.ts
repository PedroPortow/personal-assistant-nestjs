import { Body, Controller, Delete, Get, Param, Post, Put, Request, UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { TransactionService } from './transaction.service'
import { CreateTransactionDto, UpdateTransactionDto } from './dto'
import { Types } from 'mongoose'
import { LLMService } from '../llm/llm.service'
import { NaturalLanguageExpenseDto } from '../llm/dto'
import { TransactionTypes } from './transaction.schema'

@Controller('transactions')
@UseGuards(JwtAuthGuard)
export class TransactionController {
  constructor(
    private readonly transactionService: TransactionService,
    private readonly llmService: LLMService
  ) {}

  @Post()
  async create(@Request() req: any, @Body() dto: CreateTransactionDto) {
    return this.transactionService.create(Types.ObjectId.createFromHexString(req.user.userId), dto)
  }

  @Get()
  async findAll(@Request() req: any) {
    return this.transactionService.findAllByUser(Types.ObjectId.createFromHexString(req.user.userId))
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req: any) {
    return this.transactionService.findOne(id, Types.ObjectId.createFromHexString(req.user.userId))
  }

  @Put(':id')
  async update(@Param('id') id: string, @Request() req: any, @Body() dto: UpdateTransactionDto) {
    return this.transactionService.update(id, Types.ObjectId.createFromHexString(req.user.userId), dto)
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Request() req: any) {
    return this.transactionService.delete(id, Types.ObjectId.createFromHexString(req.user.userId))
  }

  @Post('parse')
  async createFromNaturalLanguage(@Request() req: any, @Body() dto: NaturalLanguageExpenseDto) {
    const parsedExpense = await this.llmService.parseExpenseFromText(dto.text)

    const createDto: CreateTransactionDto = {
      description: parsedExpense.description,
      amount: parsedExpense.amount,
      type: parsedExpense.type as TransactionTypes,
      category: parsedExpense.category as 'food' | 'transport' | 'entertainment' | 'other',
      date: parsedExpense.date ? new Date(parsedExpense.date) : new Date()
    }

    return this.transactionService.create(Types.ObjectId.createFromHexString(req.user.userId), createDto)
  }
}
