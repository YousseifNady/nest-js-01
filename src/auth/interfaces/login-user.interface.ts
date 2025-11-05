import { UserEntity } from '../../user/entities/user.entity';

export interface LoginUserInterface {
  message: string;
  data: {
    user: UserEntity;
    accessToken: string;
  };
}
