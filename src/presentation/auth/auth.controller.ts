import { AuthService } from './auth.service';
import { Controller, Post, Body } from '@nestjs/common';
import { Public } from '../../core/decorators/public.decorator';
import { SignInDto } from './dtos/signin.dto';
import { SignUpDto } from './dtos/signup.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('signin')
  async signin(@Body() dto: SignInDto) {
    const { user, access_token } = await this.authService.SignIn(dto);
    return { ...user, access_token };
  }

  @Public()
  @Post('signup')
  async signup(@Body() dto: SignUpDto) {
    const { user, access_token } = await this.authService.SignUp(dto);
    return { ...user, access_token };
  }
}
