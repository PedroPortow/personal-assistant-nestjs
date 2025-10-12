import { CallHandler, ExecutionContext, Injectable, NestInterceptor, HttpException, HttpStatus } from '@nestjs/common'
import { Observable, throwError } from 'rxjs'
import { catchError } from 'rxjs/operators'

@Injectable()
export class ErrorInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      catchError((error) => {
        console.log('error =>', error)
        if (error instanceof HttpException) {
          const status = error.getStatus()

          const response = error.getResponse() as any
          const rawMessage = typeof response === 'string' ? response : response?.message
          const message = Array.isArray(rawMessage) ? rawMessage[0] : rawMessage ?? 'Erro' 

          return throwError(() => new HttpException({ data: null, message }, status))
        }


        const message = error?.message ?? 'Erro interno do servidor'
        return throwError(() => new HttpException({ data: null, message }, HttpStatus.INTERNAL_SERVER_ERROR))
      })
    )
  }
}


