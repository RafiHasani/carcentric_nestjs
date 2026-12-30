import { IsArray } from 'class-validator';
import { UploadFileItemDto } from './upload.file.dto';

export class UploadFilesDto {
  @IsArray()
  files: UploadFileItemDto[];
}
