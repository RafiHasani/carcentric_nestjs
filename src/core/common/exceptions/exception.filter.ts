import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
} from '@nestjs/common';
import { Response } from 'express';

@Catch(HttpException)
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    response.status(status).json({
      data: null,
      statusCode: status,
      message:
        typeof exceptionResponse === 'object'
          ? (exceptionResponse as { message: string | string[] }).message
          : exceptionResponse || exception.message,
      error: (exceptionResponse as { error?: string }).error || 'Error',
    });
  }
}
