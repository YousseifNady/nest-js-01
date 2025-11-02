import { Module } from '@nestjs/common';
import { UserEntity } from './user.entity';

@Module({
  imports: [],
  controllers: [],
  providers: [],
  exports: [UserEntity],
})
export class UserModule {}
