import { Injectable, Inject } from '@nestjs/common'
import { TransactionService } from '../transaction/transaction.service'
import type { LLMProvider } from '../llm/interfaces/llm-provider.interface'
import { IntentDto, IntentSchema } from './dto'
import { Types } from 'mongoose'
import { CreateTransactionDto } from '../transaction/dto'
import { Intents } from './intents'
import { TransactionTypes } from '../transaction/transaction.schema'

type IntentHandler = (userId: Types.ObjectId, intent: IntentDto) => Promise<any>

@Injectable()
export class AgentService {
  private readonly intentHandlers: Record<string, IntentHandler>

  constructor(
    @Inject('LLM_PROVIDER') private readonly llmProvider: LLMProvider,
    private readonly transactionService: TransactionService
  ) {
    this.intentHandlers = {
      [Intents.CREATE_TRANSACTION]: this.handleCreateTransaction.bind(this),
      [Intents.LIST_TRANSACTIONS]: this.handleListTransactions.bind(this),
      [Intents.UPDATE_TRANSACTION]: this.handleUpdateTransaction.bind(this),
      [Intents.DELETE_TRANSACTION]: this.handleDeleteTransaction.bind(this),
    }
  }

  async processMessage(userId: Types.ObjectId, message: string): Promise<any> {
    const intent = await this.detectIntent(message)
    
    const handler = this.intentHandlers[intent.intent]
    
    if (handler) {
      return handler(userId, intent)
    }

    return {
      success: false,
      message: 'Desculpe, não entendi sua solicitação. Você pode me pedir para criar, listar, atualizar ou deletar transações.',
      intent: intent.intent
    }
  }

  async detectIntent(message: string): Promise<IntentDto> {
    const prompt = `Analyze the following message and determine the user's intent: "${message}"
    
    Classify the intent as one of:
    - create_transaction: user wants to register a new expense or income
    - list_transactions: user wants to see their transactions
    - update_transaction: user wants to modify an existing transaction
    - delete_transaction: user wants to remove a transaction
    - unknown: cannot determine the intent
    
    Also extract relevant entities:
    - description: what was purchased or earned
    - amount: numeric value (must be positive)
    - type: "income" or "expense"
    - category: category of the transaction (food, transport, entertainment, shopping, bills, other)
    - date: date in ISO format if mentioned
    - transactionId: ID of the transaction if updating or deleting
    
    Provide a confidence score between 0 and 1.
    
    Examples:
    - "Gastei 50 reais no almoço" -> create_transaction, entities: {description: "almoço", amount: 50, type: "expense", category: "food"}
    - "Recebi 1000 de salário" -> create_transaction, entities: {description: "salário", amount: 1000, type: "income"}
    - "Mostre minhas transações" -> list_transactions
    - "Liste meus gastos" -> list_transactions`

    return this.llmProvider.generateStructuredOutput({ schema: IntentSchema, prompt })
  }

  async handleCreateTransaction(userId: Types.ObjectId, intent: IntentDto): Promise<any> {
    if (!intent.entities?.amount || !intent.entities?.description) {
      return { success: false, message: 'Para criar uma transação, preciso saber o valor e a descrição. 😛' }
    }

    const dto: CreateTransactionDto = {
      description: intent.entities.description,
      amount: intent.entities.amount,
      type: intent.entities.type as TransactionTypes || TransactionTypes.expense,
      category: (intent.entities.category as any) || 'other',
      date: intent.entities.date ? new Date(intent.entities.date) : new Date()
    }

    const transaction = await this.transactionService.create(userId, dto)

    return {
      success: true,
      message: `Transação criada com sucesso! ${dto.type === TransactionTypes.expense ? 'Despesa' : 'Receita'} de R$ ${dto.amount} para ${dto.description}. 😛`,
      data: transaction
    }
  }

  async handleListTransactions(userId: Types.ObjectId): Promise<any> {
    const transactions = await this.transactionService.findAllByUser(userId)

    return { success: true, message: `Você tem ${transactions.length} transação(ões) registrada(s).`, data: transactions }
  }

  async handleUpdateTransaction(userId: Types.ObjectId, intent: IntentDto): Promise<any> {
    if (!intent.entities?.transactionId) {
      return { success: false, message: 'Para atualizar uma transação, preciso saber qual transação você quer modificar. 😛' }
    }

    const updateData: any = {}
    if (intent.entities.amount) updateData.amount = intent.entities.amount
    if (intent.entities.description) updateData.description = intent.entities.description
    if (intent.entities.type) updateData.type = intent.entities.type
    if (intent.entities.category) updateData.category = intent.entities.category
    if (intent.entities.date) updateData.date = new Date(intent.entities.date)

    const transaction = await this.transactionService.update(intent.entities.transactionId, userId, updateData)

    return {
      success: true,
      message: 'Transação atualizada com sucesso!',
      data: transaction
    }
  }

  async handleDeleteTransaction(userId: Types.ObjectId, intent: IntentDto): Promise<any> {
    if (!intent.entities?.transactionId) {
      return {
        success: false,
        message: 'Para deletar uma transação, preciso saber qual transação você quer remover.'
      }
    }

    await this.transactionService.delete(intent.entities.transactionId, userId)

    return {
      success: true,
      message: 'Transação deletada com sucesso!'
    }
  }
}
