import { z } from 'zod'

export interface StructuredOutputOptions<T extends z.ZodType> {
  schema: T
  prompt: string
}

export interface LLMProvider {
  generateStructuredOutput<T extends z.ZodType>(options: StructuredOutputOptions<T>): Promise<z.infer<T>>
}
