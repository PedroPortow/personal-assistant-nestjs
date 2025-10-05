import { Body, Controller, Delete, Get, Param, Post, Put, Request, UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { ExpensesService } from './expense.service'
import { CreateExpenseDto, UpdateExpenseDto } from './dto/index.js'
import { Types } from 'mongoose'
import { LLMService } from '../llm/llm.service'
import { NaturalLanguageExpenseDto } from '../llm/dto'

@Controller('expenses')
@UseGuards(JwtAuthGuard)
export class ExpensesController {
  constructor(
    private readonly expensesService: ExpensesService,
    private readonly llmService: LLMService
  ) {}

  @Post()
  async create(@Request() req: any, @Body() dto: CreateExpenseDto) {
    return this.expensesService.create(new Types.ObjectId(req.user.userId), dto)
  }

  @Get()
  async findAll(@Request() req: any) {
    return this.expensesService.findAllByUser(new Types.ObjectId(req.user.userId))
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req: any) {
    return this.expensesService.findOne(id, new Types.ObjectId(req.user.userId))
  }

  @Put(':id')
  async update(@Param('id') id: string, @Request() req: any, @Body() dto: UpdateExpenseDto) {
    return this.expensesService.update(id, new Types.ObjectId(req.user.userId), dto)
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Request() req: any) {
    return this.expensesService.delete(id, new Types.ObjectId(req.user.userId))
  }

  @Post('parse')
  async createFromNaturalLanguage(@Request() req: any, @Body() dto: NaturalLanguageExpenseDto) {
    const parsedExpense = await this.llmService.parseExpenseFromText(dto.text)

    const createDto: CreateExpenseDto = {
      description: parsedExpense.description,
      amount: parsedExpense.amount,
      date: parsedExpense.date ? new Date(parsedExpense.date) : new Date(),
      type: parsedExpense.type || 'other'
    }

    return this.expensesService.create(new Types.ObjectId(req.user.userId), createDto)
  }
}
