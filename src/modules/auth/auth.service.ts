import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common'
import { UsersService } from '../user/user.service'
import { JwtService } from '@nestjs/jwt'
import { compare, hash } from 'bcrypt'
import { signInDto } from './dto/sign-in.dto'
import { SafeUserDto } from './dto/safe-user.dto'
import { RegisterDto } from './dto/register.dto'

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService, // dependency injection desses carinhas
    private readonly jwtService: JwtService
  ) {}

  async validateUser(email: string, password: string): Promise<SafeUserDto | null> {
    const user = await this.usersService.findByEmail(email)

    if (user && (await compare(password, user.password))) {
      return new SafeUserDto(user)
    }

    return null
  }

  async signIn(payload: signInDto): Promise<{ access_token: string; user: SafeUserDto }> {
    const user = await this.validateUser(payload.email, payload.password)

    if (!user) {
      throw new UnauthorizedException('Credenciais invalidas!!')
    }

    return {
      access_token: this.jwtService.sign({ sub: user._id, email: user.email }),
      user: user
    }
  }

  async register(payload: RegisterDto): Promise<{ access_token: string; user: SafeUserDto }> {
    const existingUser = await this.usersService.findByEmail(payload.email)

    if (existingUser) {
      throw new BadRequestException('Usuário com email já registrado')
    }

    const password = await hash(payload.password, 10)
    const user = await this.usersService.create({ ...payload, password })

    return {
      access_token: this.jwtService.sign({ sub: user._id, email: user.email }),
      user: new SafeUserDto(user)
    }
  }
}
