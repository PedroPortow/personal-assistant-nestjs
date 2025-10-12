import { createParamDecorator, ExecutionContext } from '@nestjs/common';

// os controllers vão receber só o userId, não precisam lidar com o request completo.
// faz sentido? hmmmmmmmm
export const User = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest()

    const { userId } = request.user
    
    return userId
  },
);