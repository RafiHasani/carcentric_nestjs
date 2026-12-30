import {
  IsString,
  Length,
  IsNotEmpty,
  IsEmail,
  IsEnum,
  IsOptional,
  IsObject,
} from 'class-validator';
import { Role } from '../../../core/common/enums/user.roles.enum';

export class SignUpDto {
  @IsString()
  @Length(2, 50)
  name: string;

  @Length(3, 25)
  @IsNotEmpty()
  @IsString()
  @IsEmail()
  username: string;

  @IsString()
  @Length(6, 25)
  password: string;

  @IsEnum(Role)
  role: Role;

  @IsOptional()
  @IsString()
  avatar?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsObject()
  address?: Record<string, unknown>;
}
