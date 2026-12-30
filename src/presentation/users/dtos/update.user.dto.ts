import { IsString, IsOptional } from 'class-validator';

export class UpdateUserDto {
  @IsString()
  name: string;

  @IsOptional()
  address?: Record<string, unknown>;

  @IsOptional()
  @IsString()
  phone?: string;
}
