import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { AgentService } from './agent.service'
import { TransactionModule } from '../transaction/transaction.module'
import { MistralProvider } from '../llm/providers/mistral.provider'

const LLM_PROVIDER = 'LLM_PROVIDER'

@Module({
  imports: [ConfigModule, TransactionModule],
  providers: [
    {
      provide: LLM_PROVIDER,
      useClass: MistralProvider
    },
    AgentService
  ],
  exports: [AgentService]
})
export class AgentModule {}
