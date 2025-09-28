export class CreateUserDto {
  name: string
  password: string // In production, handle securely
  email?: string
  _id?: string
}
