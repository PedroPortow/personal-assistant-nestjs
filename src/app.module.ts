import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './modules/user/user.module';

@Module({
  imports: [
    MongooseModule.forRoot(
      'mongodb+srv://pedrolportow_db_user:haPi3x4QYBYL3fGZ@zap.k4juhja.mongodb.net/?retryWrites=true&w=majority&appName=zap',
    ),
    UsersModule,
  ],
})
export class AppModule {}
