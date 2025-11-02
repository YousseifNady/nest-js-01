import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDto } from './dto/register-user.dto';
import { LoginUserDto } from './dto/login-user.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  register(@Body() authData: RegisterUserDto) {
    return this.authService.register(authData);
  }

  @Post('login')
  async login(@Body() userData: LoginUserDto) {
    return await this.authService.login(userData);
  }
}
