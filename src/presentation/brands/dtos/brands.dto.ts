import { IsString, Length, IsBoolean } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreateBrandDto {
  @IsString()
  @Length(2, 50)
  name: string;

  @IsString()
  logoUrl: string;

  @IsBoolean()
  isActive: boolean;
}

export class UpdateBrandDto extends PartialType(CreateBrandDto) {}
