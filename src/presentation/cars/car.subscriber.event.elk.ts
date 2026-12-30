import {
  EventSubscriber,
  DataSource,
  EntitySubscriberInterface,
  InsertEvent,
  UpdateEvent,
  RemoveEvent,
} from 'typeorm';
import { Injectable } from '@nestjs/common';
import { ElasticsearchService } from '@nestjs/elasticsearch';
import { CarEntity } from '../../domain/entities/car.entity';

@Injectable()
@EventSubscriber()
export class CarSubscriber implements EntitySubscriberInterface<CarEntity> {
  constructor(
    private readonly dataSource: DataSource,
    private readonly elasticsearchService: ElasticsearchService,
  ) {
    this.dataSource.subscribers.push(this);
  }

  listenTo() {
    return CarEntity;
  }

  async afterInsert(event: InsertEvent<CarEntity>) {
    await this.syncToElastic(event.entity);
  }

  async afterUpdate(event: UpdateEvent<CarEntity>) {
    await this.syncToElastic(event.databaseEntity);
  }

  async afterRemove(event: RemoveEvent<CarEntity>) {
    await this.elasticsearchService.delete({
      index: 'cars',
      id: event.entityId.toString(),
    });
  }

  private async syncToElastic(car: CarEntity) {
    try {
      await this.elasticsearchService.index({
        index: 'cars',
        id: car.id.toString(),
        document: {
          title: car.title,
          brand: car.brand,
          model: car.model,
          price: car.pricePerDay,
          slug: car.slug,
          createdAt: car.createdAt,
        },
      });
      console.log(`Synced car ${car.id} to Elasticsearch`);
    } catch (error) {
      console.error('Elasticsearch Sync Error:', error);
    }
  }
}
