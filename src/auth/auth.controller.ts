import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDto } from './dto/register-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { LoginUserInterface } from '../user/interfaces/login-user.interface';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  register(@Body() authData: RegisterUserDto): RegisterUserDto {
    return this.authService.register(authData);
  }

  @Post('login')
  async login(userData: LoginUserDto): Promise<LoginUserInterface> {
    return await this.authService.login(userData);
  }
}
