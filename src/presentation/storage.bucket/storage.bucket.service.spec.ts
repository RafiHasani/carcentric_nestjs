import { Test, TestingModule } from '@nestjs/testing';
import { StorageBucketService } from './storage.bucket.service';

describe('StorageBucketService', () => {
  let service: StorageBucketService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [StorageBucketService],
    }).compile();

    service = module.get<StorageBucketService>(StorageBucketService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
