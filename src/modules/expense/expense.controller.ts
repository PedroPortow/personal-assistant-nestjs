import { Body, Controller, Delete, Get, Param, Post, Put, Request, UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { ExpensesService } from './expense.service'
import { CreateExpenseDto, UpdateExpenseDto } from './dto/index.js'
import { Types } from 'mongoose'

@Controller('expenses')
@UseGuards(JwtAuthGuard)
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}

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
}
