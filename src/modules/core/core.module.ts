import { Module, Global } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { ResponseInterceptor } from './interceptors/response.interceptor.js';
import { ConfigModule } from '@nestjs/config';
import { ErrorInterceptor } from './interceptors/error.interceptor.js';

@Global()
@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }) ],
  // providers: [
  //   {
  //     provide: APP_INTERCEPTOR,
  //     useClass: ErrorInterceptor,
  //   },
  //   {
  //     provide: APP_INTERCEPTOR,
  //     useClass: ResponseInterceptor, 
  //   },
  // ],
})
export class CoreModule {}