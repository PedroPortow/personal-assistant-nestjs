import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { UsersModule } from './modules/user/user.module'
import { AuthModule } from './modules/auth/auth.module'
import { ConfigModule } from '@nestjs/config'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    MongooseModule.forRoot(
      // um bom dev sempre comita esse tipo de coisa
      // .env é para os fracos
      process.env.MONGO_URI as string
    ),
    AuthModule,
    UsersModule
  ]
})
export class AppModule {}
