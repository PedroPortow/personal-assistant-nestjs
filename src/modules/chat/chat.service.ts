import { Injectable } from '@nestjs/common'
import { AgentService } from '../agent/agent.service'
import { Types } from 'mongoose'

@Injectable()
export class ChatService {
  constructor(private readonly agentService: AgentService) {}

  async processMessage(userId: Types.ObjectId, message: string): Promise<any> {
    return this.agentService.processMessage(userId, message)
  }
}
