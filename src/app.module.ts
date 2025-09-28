import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { UsersModule } from './modules/user/user.module'
import { AuthModule } from './modules/auth/auth.module'

@Module({
  imports: [
    MongooseModule.forRoot(
      // um bom dev sempre comita esse tipo de coisa
      // .env é para os fracos
      'mongodb+srv://pedrolportow_db_user:haPi3x4QYBYL3fGZ@zap.k4juhja.mongodb.net/?retryWrites=true&w=majority&appName=zap'
    ),
    AuthModule,
    UsersModule
  ]
})
export class AppModule {}
