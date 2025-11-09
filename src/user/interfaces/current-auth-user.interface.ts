import { UserEntity } from '../entities/user.entity';

export interface CurrentAuthUserInterface {
  message: string;
  data: UserEntity | null;
}
