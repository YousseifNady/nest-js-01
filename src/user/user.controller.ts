import { Controller, Get, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { AllUsersInterface } from './interfaces/all-users.interface';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { CurrentUser } from '../auth/decorators/user.decorator';
import { UserEntity } from './entities/user.entity';

@Controller('user')
@UseGuards(JwtAuthGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async getALl(): Promise<AllUsersInterface> {
    return await this.userService.getALlUsers();
  }

  @Get('/authenticated')
  getAuthenticated(@CurrentUser() user: UserEntity) {
    return {
      message: 'Authenticated user data retrieved successfully',
      data: user,
    };
  }
}
