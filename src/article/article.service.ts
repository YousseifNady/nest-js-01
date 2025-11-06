import { Injectable } from '@nestjs/common';
import { CreateArticleDto } from './dto/create-article.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ArticleEntity } from './entities/article.entity';
import { UserEntity } from '../user/entities/user.entity';

@Injectable()
export class ArticleService {
  constructor(
    @InjectRepository(ArticleEntity)
    private readonly articleRepository: Repository<ArticleEntity>,
  ) {}

  async store(
    user: UserEntity,
    data: CreateArticleDto,
  ): Promise<ArticleEntity> {
    const article = new ArticleEntity();

    article.title = data.title;
    article.content = data.content;
    article.user_id = user.id;

    return await this.articleRepository.save(article);
  }
}
