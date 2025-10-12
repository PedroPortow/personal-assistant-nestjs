import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { UsersModule } from './modules/user/user.module'
import { AuthModule } from './modules/auth/auth.module'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { TransactionModule } from './modules/transaction/transaction.module'
import { ChatModule } from './modules/chat/chat.module'
import { CoreModule } from './modules/core/core.module'

@Module({
  imports: [
    CoreModule,
    ConfigModule.forRoot({
      isGlobal: true
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URI')
      }),
      inject: [ConfigService]
    }),
    AuthModule,
    UsersModule,
    TransactionModule,
    ChatModule
  ]
})
export class AppModule {}
