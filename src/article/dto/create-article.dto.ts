import { IsNotEmpty } from 'class-validator';
import { Exclude } from 'class-transformer';

export class CreateArticleDto {
  @IsNotEmpty()
  title: string;

  content: string;
}
