import { Controller, Get, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { AllUsersInterface } from './interfaces/all-users.interface';
import { JwtAuthGuard } from '../auth/guards/auth.guard';

@Controller('user')
@UseGuards(JwtAuthGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async getALl(): Promise<AllUsersInterface> {
    return await this.userService.getALlUsers();
  }
}
