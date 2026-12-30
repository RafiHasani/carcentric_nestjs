import {
  IsString,
  Length,
  IsEnum,
  IsNumber,
  Min,
  Max,
  IsOptional,
  IsObject,
  IsBoolean,
  IsArray,
} from 'class-validator';
import { CarType } from '../../../core/common/enums/cartype.enum';

export class CreateCarDto {
  @IsString()
  @Length(2, 100)
  title: string;

  @IsString()
  @Length(2, 50)
  brand: string;

  @IsString()
  @Length(1, 50)
  model: string;

  @IsEnum(CarType)
  carType: CarType;

  @IsNumber()
  @Min(1980)
  @Max(new Date().getFullYear())
  year: number;

  @IsNumber()
  @Min(1)
  @Max(10000)
  pricePerDay: number;

  @IsOptional()
  @IsObject()
  address?: Record<string, unknown>;

  @IsBoolean()
  isAvailable: boolean;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  images?: string[];
}
