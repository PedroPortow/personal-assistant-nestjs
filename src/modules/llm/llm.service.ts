import { Injectable, Inject } from '@nestjs/common'
import type { LLMProvider } from './interfaces/llm-provider.interface'
import { ParsedExpenseDto, ParsedExpenseSchema } from './dto'

const LLM_PROVIDER = 'LLM_PROVIDER'

@Injectable()
export class LLMService {
  constructor(@Inject(LLM_PROVIDER) private readonly llmProvider: LLMProvider) {}

  async parseExpenseFromText(text: string): Promise<ParsedExpenseDto> {
    const prompt = `Extract expense information from the following text: "${text}".
    
    Parse the expense details including:
    - description: what was purchased or spent on
    - amount: the numeric amount spent
    - date: the date if mentioned (in ISO format), otherwise omit
    - type: the category of expense (e.g., food, transport, entertainment, shopping, bills, etc.)

    Text to parse: "${text}"`

    return this.llmProvider.generateStructuredOutput({
      schema: ParsedExpenseSchema,
      prompt
    })
  }
}
