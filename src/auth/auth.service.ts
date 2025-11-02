import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { UserEntity } from '../user/user.entity';
import { RegisterUserDto } from './dto/register-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { LoginUserDto } from './dto/login-user.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly jwtService: JwtService,
  ) {}
  async register(authData: RegisterUserDto) {
    const existingUser = await this.userRepository.findOne({
      where: { email: authData.email },
    });

    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const user = this.userRepository.create(authData);
    const createdUser = await this.userRepository.save(user);

    return {
      message: 'User created successfully',
      data: createdUser,
    };
  }

  async login(data: LoginUserDto) {
    const userData = await this.userRepository.findOneBy({ email: data.email });

    if (!userData) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return {
      message: 'User logged successfully',
      data: {
        user: {
          name: userData.name,
          email: userData.email,
        },
        accessToken: this.generateAccessToken(userData),
      },
    };
  }

  generateAccessToken(data: UserEntity): string {
    return this.jwtService.sign({
      email: data.email,
      expiresIn: Math.floor(Date.now() / 1000) - 30,
    });
  }
}
