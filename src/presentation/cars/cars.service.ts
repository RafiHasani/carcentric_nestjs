import { CarEntity } from '../../domain/entities/car.entity';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThanOrEqual, ILike } from 'typeorm';
import { CarModel } from '../../domain/models/car.model';
import { Constants } from '../../core/common/constants';
import { PaginatedResponseModel } from '../../domain/models/pagination.model';
import { CreateCarDto } from './dtos/car.dto';
import { SearchService } from '../search/search.service';
import { StorageBucketService } from '../storage.bucket/storage.bucket.service';
import { FilterCarDto } from './dtos/car.filter.dto';
import { PaginationDto } from './dtos/car.pagination.dto';
import { UploadFilesDto } from '../storage.bucket/dtos/upload.files.dto';
import { UpdateCarDto } from './dtos/car.update.dto';

@Injectable()
export class CarsService {
  constructor(
    @InjectRepository(CarEntity)
    private readonly carRepo: Repository<CarEntity>,
    private readonly searchService: SearchService,
    private readonly storageBucketService: StorageBucketService,
  ) {}

  async create(ownerId: string, dto: CreateCarDto) {
    const car = this.carRepo.create({
      ...dto,
      owner: { id: ownerId },
    });
    const saved = await this.carRepo.save(car);
    return CarModel.fromEntity(saved);
  }

  async myCars(myId: string) {
    const myCars = this.carRepo.find({
      where: {
        owner: {
          id: myId,
        },
      },
    });
    return myCars;
  }

  async findAll() {
    const cars = await this.carRepo.find({
      relations: { owner: true },
    });
    return CarModel.fromEntities(cars);
  }

  async findOne(id: string) {
    const car = await this.carRepo.findOne({
      where: { id },
      relations: { owner: true },
    });
    if (!car) throw new Error('Car not found');
    return CarModel.fromEntity(car);
  }

  async findBySlug(slug: string) {
    const car = await this.carRepo.findOne({ where: { slug } });
    if (!car) {
      throw new NotFoundException(`Car with slug "${slug}" not found`);
    }
    return CarModel.fromEntity(car);
  }

  async update(id: string, userId: string, dto: UpdateCarDto) {
    const car = await this.carRepo.findOne({
      where: { id },
      relations: { owner: true },
    });
    if (!car) throw new Error('Car not found');
    if (car.owner.id !== userId) {
      throw new Error('Forbidden');
    }
    this.carRepo.merge(car, dto);
    const updated = await this.carRepo.save(car);
    return CarModel.fromEntity(updated);
  }

  async remove(id: string, userId: string) {
    const car = await this.carRepo.findOne({
      where: { id },
      relations: { owner: true },
    });
    if (!car) throw new Error('Car not found');
    if (car.owner.id !== userId) {
      throw new Error('Forbidden');
    }
    await this.carRepo.remove(car);
    return { message: 'Car deleted successfully' };
  }

  async searchCheapCars(maxPrice: number) {
    const query = {
      range: {
        price: { lte: maxPrice },
      },
    };
    return this.searchService.search('cars', query);
  }

  async getCarsRecentlyAdded(filter: FilterCarDto) {
    const { brand, page, limit } = filter;
    const threeWeeksAgo = new Date();
    threeWeeksAgo.setDate(threeWeeksAgo.getDate() - 100);
    const where: any = {};
    if (brand != undefined) {
      if (brand == 'all') {
        where.createdAt = MoreThanOrEqual(threeWeeksAgo);
        const [cars, totalCount] = await this.carRepo.findAndCount({
          skip: (page - 1) * limit,
          take: limit ?? Constants.PAGE_LIMIT,
          where: where,
          order: { createdAt: 'DESC' },
          relations: { owner: true },
        });
        return new PaginatedResponseModel(cars, totalCount, page, limit);
      } else {
        where.brand = ILike(brand);
        where.createdAt = MoreThanOrEqual(threeWeeksAgo);
        const [cars, totalCount] = await this.carRepo.findAndCount({
          skip: (page - 1) * limit,
          take: limit ?? Constants.PAGE_LIMIT,
          where: where,
          order: { createdAt: 'DESC' },
          relations: { owner: true },
        });
        return new PaginatedResponseModel(cars, totalCount, page, limit);
      }
    }
  }

  async getCarsPaginated(paginate: PaginationDto) {
    const { page, limit } = paginate;
    const [cars, totalCount] = await this.carRepo.findAndCount({
      skip: (page - 1) * limit,
      take: limit ?? Constants.PAGE_LIMIT,
      relations: { owner: true },
    });
    const carList = CarModel.fromEntities(cars);
    return new PaginatedResponseModel(carList, totalCount, page, limit);
  }

  async findFilteredCars(filterDto: any): Promise<any> {
    const { brand, model, maxPrice, isAvailable, title, page, limit, sort } =
      filterDto;

    const must: any[] = [];
    const filter: any[] = [];
    if (brand) must.push({ match: { brand } });
    if (model) must.push({ match: { model } });
    if (title) must.push({ match: { title } });
    if (isAvailable !== undefined) {
      filter.push({ term: { isAvailable } });
    }
    if (maxPrice) {
      filter.push({ range: { price: { lte: maxPrice } } });
    }
    const query = {
      bool: {
        must: must.length > 0 ? must : { match_all: {} },
        filter: filter,
      },
    };
    const [cars, total] = await this.searchService.search(
      'cars',
      query,
      page,
      limit,
      sort,
    );

    return new PaginatedResponseModel(cars, total, page, limit);
  }

  async getCarUploadUrlImages(id: string, dto: UploadFilesDto) {
    const uploadResponse =
      await this.storageBucketService.getPresignedUrlUpload(
        Constants.carcentricBucket,
        dto.files,
      );
    return uploadResponse;
  }
}
