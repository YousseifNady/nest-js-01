import { IsEmail, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateArticleDto } from '../../article/dto/create-article.dto';

export class UpdateUserDto {
  @IsOptional()
  name: string;

  @IsOptional()
  @IsEmail()
  email: string;

  @IsOptional()
  password: string;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => CreateArticleDto)
  articles?: CreateArticleDto[];
}
