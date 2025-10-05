import { Injectable, Inject } from '@nestjs/common'
import type { LLMProvider } from './interfaces/llm-provider.interface'
import { ParsedExpenseDto, ParsedExpenseSchema } from './dto'

@Injectable()
export class LLMService {
  constructor(@Inject('LLM_PROVIDER') private readonly llmProvider: LLMProvider) {}

  async parseExpenseFromText(text: string): Promise<ParsedExpenseDto> {
    const prompt = `Extract expense information from the following text: "${text}".
    
      Parse the expense details including:
      - description: what was purchased or spent on
      - amount: the numeric amount spent (needs to be higher than 0)
      - date: the date if mentioned (in ISO format), otherwise omit
      - category: the expense category (food, transport, entertainment, shopping, bills, other, etc.)
      - type: the type of expense (expense or income)
    `

    return this.llmProvider.generateStructuredOutput({ schema: ParsedExpenseSchema, prompt })
  }
}
