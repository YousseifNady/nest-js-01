import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateArticleDto } from '../../article/dto/create-article.dto';

export class CreateUserDto {
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  password: string;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => CreateArticleDto)
  articles?: CreateArticleDto[];
}
