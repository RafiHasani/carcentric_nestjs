import { BrandsService } from './brands.service';
import { Controller, Post, Get, Delete, Body, Param } from '@nestjs/common';
import { IsAdmin } from '../../core/decorators/admin.decorator';
import { Public } from '../../core/decorators/public.decorator';
import { CreateBrandDto } from './dtos/brands.dto';

@Controller('brands')
export class BrandsController {
  constructor(private readonly service: BrandsService) {}

  @Post()
  @IsAdmin()
  async createBrand(@Body() dto: CreateBrandDto) {
    return this.service.create(dto);
  }

  @Get()
  @Public()
  async findAllBrand() {
    return this.service.findAll();
  }

  @Delete(':id')
  @IsAdmin()
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
