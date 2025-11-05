import { UserEntity } from '../../user/entities/user.entity';

export interface RegisterUserInterface {
  message: string;
  data: UserEntity;
}
