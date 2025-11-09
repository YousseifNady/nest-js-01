import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDto } from './dto/register-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { RegisterUserInterface } from './interfaces/register-user.interface';
import { LoginUserInterface } from './interfaces/login-user.interface';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  async register(
    @Body() authData: RegisterUserDto,
  ): Promise<RegisterUserInterface> {
    return await this.authService.register(authData);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() userData: LoginUserDto): Promise<LoginUserInterface> {
    return await this.authService.login(userData);
  }
}
