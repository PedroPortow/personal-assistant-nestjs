import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { LLMService } from './llm.service'
import { MistralProvider } from './providers/mistral.provider'

const LLM_PROVIDER = 'LLM_PROVIDER'

@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: LLM_PROVIDER,
      useClass: MistralProvider
    },
    LLMService
  ],
  exports: [LLMService]
})
export class LLMModule {}
