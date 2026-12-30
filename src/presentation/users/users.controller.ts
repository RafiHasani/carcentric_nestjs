import { FileInterceptor } from '@nestjs/platform-express';
import { UsersService } from './users.service';
import {
  Controller,
  Get,
  Patch,
  Post,
  Request,
  Body,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { UpdateUserDto } from './dtos/update.user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  getProfile(@Request() req: any) {
    const userID = req.user.sub;
    const user = this.usersService.getUserProfile(userID);
    return user;
  }

  @Patch('profile')
  updateProfile(@Request() req: any, @Body() dto: UpdateUserDto) {
    const userID = req.user.id;
    const user = this.usersService.updateUserProfile(userID, dto);
    return user;
  }

  @Post('uploadprofile')
  @UseInterceptors(
    FileInterceptor('file', { limits: { files: 1, fileSize: 1048576 } }),
  )
  async uploadProfile(@Request() req: any, @UploadedFile() file: any) {
    const userID = req.user.id;
    console.log(userID);
    const response = await this.usersService.uploadProfileImage(userID, file);
    return response;
  }
}
