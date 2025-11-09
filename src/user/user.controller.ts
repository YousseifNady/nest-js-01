import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { AllUsersInterface } from './interfaces/all-users.interface';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { CurrentUser } from '../auth/decorators/user.decorator';
import { UserEntity } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('user')
@UseGuards(JwtAuthGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async getALl(): Promise<AllUsersInterface> {
    return await this.userService.getALlUsers();
  }

  @Get('/authenticated')
  async getAuthenticated(@CurrentUser() user: UserEntity) {
    return await this.userService.getCurrentAuthenticatedUser(user.id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() data: CreateUserDto) {
    return await this.userService.store(data);
  }

  @Get('/:id')
  async show(@Param('id') id: number) {
    return await this.userService.show(id);
  }

  @Put('/:id')
  async update(@Param('id') id: number, @Body() data: UpdateUserDto) {
    return await this.userService.update(id, data);
  }

  @Delete('/:id')
  async destroy(@Param('id') id: number) {
    return await this.userService.delete(id);
  }
}
