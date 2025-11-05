import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { UserEntity } from '../user/entities/user.entity';
import { RegisterUserDto } from './dto/register-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { LoginUserDto } from './dto/login-user.dto';
import { JwtService } from '@nestjs/jwt';
import { RegisterUserInterface } from './interfaces/register-user.interface';
import { LoginUserInterface } from './interfaces/login-user.interface';
import { Request } from 'express';
import { JwtPayloadInterface } from './interfaces/jwt-payload.interface';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly jwtService: JwtService,
  ) {}
  async register(authData: RegisterUserDto): Promise<RegisterUserInterface> {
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

  async login(data: LoginUserDto): Promise<LoginUserInterface> {
    const userData = await this.userRepository.findOneBy({ email: data.email });

    if (!userData) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return {
      message: 'User logged successfully',
      data: {
        user: userData,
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

  async verifyAuth(request: Request) {
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException('Token not found');
    }
    try {
      const payload: JwtPayloadInterface = await this.jwtService.verifyAsync(
        token,
        {
          secret: 'hard!to-guess_secret',
        },
      );

      const user = await this.userRepository.findOne({
        where: { email: payload.email },
      });

      if (!user) {
        throw new UnauthorizedException('User not found');
      }

      request['user'] = user;

      return true;
    } catch (error) {
      throw new UnauthorizedException(error);
    }
  }

  extractTokenFromHeader(request: Request): string | undefined {
    const authHeader = request.headers.authorization;
    if (!authHeader) {
      return undefined;
    }

    const [type, token] = authHeader.split(' ');
    return type === 'Bearer' ? token : undefined;
  }
}
