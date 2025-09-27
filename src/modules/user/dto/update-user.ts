export class UpdateUserDto {
  name: string;
  password: string; // In production, handle securely
  email?: string;
}
