import { Module } from '@nestjs/common';
import { StorageBucketService } from './storage.bucket.service';

@Module({
  providers: [StorageBucketService]
})
export class StorageBucketModule {}
