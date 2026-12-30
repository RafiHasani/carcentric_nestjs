import { IsArray, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class UploadFileItemDto {
  @IsString()
  fileName: string;

  @IsString()
  contentType: string;

  @IsString()
  fileKey: string;
}

export class UploadFilesDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UploadFileItemDto)
  files: UploadFileItemDto[];
}
