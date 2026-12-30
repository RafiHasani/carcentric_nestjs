import { Injectable } from '@nestjs/common';
import { ElasticsearchService } from '@nestjs/elasticsearch';
import { Constants } from '../../core/common/constants';

@Injectable()
export class SearchService {
  constructor(private readonly elasticsearchService: ElasticsearchService) {}

  async search<T = Record<string, any>>(
    index: string,
    query: Record<string, any>,
    page = 1,
    limit = Constants.PAGE_LIMIT,
    sortType: 'asc' | 'desc' = Constants.ASC_SORT,
    sortField = 'price',
  ): Promise<[T[], number]> {
    const safePage = Math.max(1, page);

    const { hits } = await this.elasticsearchService.search<T>({
      index,
      size: limit,
      from: (safePage - 1) * limit,
      query,
      sort: [{ [sortField]: { order: sortType } }],
    });

    const data = hits.hits
      .map((item) => item._source)
      .filter((source): source is T => source !== undefined);

    const totalCount =
      typeof hits.total === 'number' ? hits.total : (hits.total?.value ?? 0);

    return [data, totalCount];
  }
}
