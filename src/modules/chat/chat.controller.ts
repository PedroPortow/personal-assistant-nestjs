import { Body, Controller, Post, Request, UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { ChatService } from './chat.service'
import { Types } from 'mongoose'
import { User } from '@core/decorators'

@Controller('chat')
@UseGuards(JwtAuthGuard)
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post('message')
  async sendMessage(@User() userId: string, @Body() dto: { text: string }) {
    return this.chatService.processMessage(Types.ObjectId.createFromHexString(userId), dto.text)
  }
}
