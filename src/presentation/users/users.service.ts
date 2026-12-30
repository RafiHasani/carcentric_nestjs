import { OperationFailedException } from './../../core/common/exceptions/exceptions';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '../../domain/entities/user.entity';
import { Repository } from 'typeorm';
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { UserNotFoundException } from '../../core/common/exceptions/exceptions';
import { UserModel } from '../../domain/models/user.model';
import { Constants } from '../../core/common/constants';
import { StorageBucketService } from '../storage.bucket/storage.bucket.service';
import { UpdateUserDto } from './dtos/update.user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
    private readonly storageService: StorageBucketService,
  ) {}

  async getUserProfile(userId: string) {
    try {
      const user = await this.userRepo.findOneBy({ id: userId });
      if (!user) {
        throw new UserNotFoundException(userId);
      }
      return user;
    } catch (error) {
      if (error instanceof UserNotFoundException) throw error;
      throw new InternalServerErrorException('Error fetching user entity');
    }
  }

  async uploadProfileImage(userId: string, file: any) {
    try {
      const subFolder = Constants.usersProfileImagesBucketPath;
      const targetFileKey = `${subFolder}/${file.originalname}`;

      const uploadResponse = await this.storageService.uploadFile(
        Constants.carcentricBucket,
        targetFileKey,
        file.buffer,
        file.mimetype,
      );

      if (uploadResponse.$metadata.httpStatusCode != 200) {
        throw new OperationFailedException(
          'somthing went wrong during file upload on storage',
        );
      }

      const imageUrl = await this.storageService.getPresignedUrlByKey({
        bucket: Constants.carcentricBucket,
        fileKey: targetFileKey,
        expiresIn: 604800,
      });

      var user = await this.userRepo.findOneBy({ id: userId });
      if (!user) {
        throw new UserNotFoundException(userId);
      }

      user.avatar = imageUrl;
      await this.userRepo.save(user);

      return UserModel.fromEntity(user);
    } catch (error) {
      if (error instanceof OperationFailedException) throw error;
      throw new OperationFailedException('Error fetching user entity');
    }
  }

  async updateUserProfile(userId: string, dto: UpdateUserDto) {
    try {
      const user = await this.userRepo.preload({
        id: userId,
        ...dto,
      });
      if (!user) {
        throw new UserNotFoundException(userId);
      }
      const updatedUser = await this.userRepo.save(user);
      return UserModel.fromEntity(updatedUser);
    } catch (error) {
      if (error instanceof UserNotFoundException) throw error;
      throw new InternalServerErrorException('Error fetching user entity');
    }
  }
}
