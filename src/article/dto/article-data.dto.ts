import { ArticleEntity } from '../entities/article.entity';

export class ArticleDataDto {
  message: string;
  data: ArticleEntity | null;
}
