import { Body, Controller, Post, Request, UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { ChatService } from './chat.service'
import { Types } from 'mongoose'

@Controller('chat')
@UseGuards(JwtAuthGuard)
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post('message')
  async sendMessage(@Request() req: any, @Body() dto: { message: string }) {
    const userId = Types.ObjectId.createFromHexString(req.user.userId)
    return this.chatService.processMessage(userId, dto.message)
  }
}
