import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Response } from 'express';

export interface SuccessResponse<T = unknown> {
  data: T;
  statusCode: number;
  message: string;
  error: null;
}

@Injectable()
export class TransformationInterceptor<T> implements NestInterceptor<
  T,
  SuccessResponse<T>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<SuccessResponse<T>> {
    const statusCode = context
      .switchToHttp()
      .getResponse<Response>().statusCode;

    return next.handle().pipe(
      map((data) => ({
        data: data || ({} as T),
        statusCode,
        message: 'Success',
        error: null,
      })),
    );
  }
}
