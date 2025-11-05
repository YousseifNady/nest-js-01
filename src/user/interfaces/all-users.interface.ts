import { UserEntity } from '../entities/user.entity';

export interface AllUsersInterface {
  message: string;
  data: Array<UserEntity>;
}
