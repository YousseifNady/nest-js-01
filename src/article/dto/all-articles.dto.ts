import { ArticleEntity } from '../entities/article.entity';

export class AllArticlesDto {
  message: string;
  data: Array<ArticleEntity>;
}
