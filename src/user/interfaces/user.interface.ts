import { UserEntity } from '../entities/user.entity';

export interface UserInterface {
  message: string;
  data: UserEntity | null;
}
