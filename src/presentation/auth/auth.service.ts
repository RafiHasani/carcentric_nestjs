import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserEntity } from '../../domain/entities/user.entity';
import { HashMaker } from '../../core/utils/hash.maker';
import { DuplicateUsernameException } from '../../core/common/exceptions/exceptions';
import { SignUpDto } from './dtos/signup.dto';
import { SignInDto } from './dtos/signin.dto';
import { UserModel } from '../../domain/models/user.model';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
    private readonly jwtService: JwtService,
  ) {}

  async SignUp(dto: SignUpDto) {
    console.log(dto);
    const { username, password } = dto;

    const isDuplicateuser = await this.userRepo.findOneBy({ username });
    if (isDuplicateuser) {
      throw new DuplicateUsernameException(username);
    }

    const hashedPassword = await HashMaker.hashPassword(password);

    const userEntity = this.userRepo.create({
      ...dto,
      password: hashedPassword,
    });

    await this.userRepo.save(userEntity);

    const payload = {
      id: userEntity.id,
      username: userEntity.username,
      role: userEntity.role,
    };

    const jwt = await this.jwtService.signAsync(payload, { expiresIn: '30d' });

    const user = UserModel.fromEntity(userEntity);
    if (!user) {
      throw new Error('Something went wrong');
    }

    return {
      user,
      access_token: jwt,
    };
  }

  async SignIn(dto: SignInDto) {
    console.log(dto);
    const { username, password } = dto;

    const userEntity = await this.userRepo.findOneBy({ username });
    if (!userEntity) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isMatch = await HashMaker.comparePassword(
      password,
      userEntity.password,
    );
    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      id: userEntity.id,
      username: userEntity.username,
      role: userEntity.role,
    };

    const jwt = await this.jwtService.signAsync(payload, { expiresIn: '1d' });

    const user = UserModel.fromEntity(userEntity);
    if (!user) {
      throw new Error('Something went wrong');
    }

    return {
      user,
      access_token: jwt,
    };
  }
}
