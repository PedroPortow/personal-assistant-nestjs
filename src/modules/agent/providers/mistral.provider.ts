import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { Mistral } from '@mistralai/mistralai'
import { z } from 'zod'
import { zodToJsonSchema } from 'zod-to-json-schema'
import { LLMProvider, StructuredOutputOptions } from '../interfaces/llm-provider.interface'

@Injectable()
export class MistralProvider implements LLMProvider {
  private client: Mistral

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('MISTRAL_API_KEY')
    this.client = new Mistral({ apiKey })
  }

  async generateStructuredOutput<T extends z.ZodType>(options: StructuredOutputOptions<T>): Promise<z.infer<T>> {
    const jsonSchema = zodToJsonSchema(options.schema)

    const response = await this.client.chat.complete({
      model: 'mistral-large-latest',
      messages: [
        {
          role: 'user',
          content: options.prompt
        }
      ],
      responseFormat: {
        type: 'json_object'
      }
    })

    const content = response.choices?.[0]?.message?.content

    if (!content || typeof content !== 'string') {
      throw new Error('No valid response from LLM provider')
    }

    const parsed = JSON.parse(content)
    return options.schema.parse(parsed)
  }
}
