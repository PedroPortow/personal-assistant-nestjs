import { Body, Controller, Delete, Get, Param, Post, Put, Request, UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { TransactionService } from './transaction.service'
import { CreateTransactionDto, UpdateTransactionDto } from './dto'
import { Types } from 'mongoose'

@Controller('transactions')
@UseGuards(JwtAuthGuard)
export class TransactionController {
  constructor(
    private readonly transactionService: TransactionService,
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
}
