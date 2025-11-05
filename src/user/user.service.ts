import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { Repository } from 'typeorm';
import { AllUsersInterface } from './interfaces/all-users.interface';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async getALlUsers(): Promise<AllUsersInterface> {
    const users = await this.userRepository.find();
    return {
      message: 'Users retrieved successfully',
      data: users,
    };
  }
}
