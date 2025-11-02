import { Injectable, UnauthorizedException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { UserEntity } from '../user/user.entity';
import { RegisterUserDto } from './dto/register-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { LoginUserDto } from './dto/login-user.dto';
import { LoginUserInterface } from '../user/interfaces/login-user.interface';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}
  register(authData: RegisterUserDto): RegisterUserDto {
    return this.userRepository.create(authData);
  }

  async login(data: LoginUserDto): Promise<LoginUserInterface> {
    const userData = await this.userRepository.findOneBy({ email: data.email });

    if (!userData) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Todo: use JWT to generate an access token

    return {
      user: {
        name: userData.name,
        email: userData.email,
      },
      accessToken: '123456',
    };
  }
}
