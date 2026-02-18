import { IsEmail, IsEmpty } from 'class-validator';

export class RegisterDto {
  @IsEmpty()
  readonly name: string;

  @IsEmail()
  readonly email: string;

  @IsEmpty()
  readonly password: string;
}
