import { ConflictException, Injectable } from '@nestjs/common';
import { CreateArticleDto } from './dto/create-article.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ArticleEntity } from './entities/article.entity';
import { UserEntity } from '../user/entities/user.entity';
import { AllArticlesDto } from './dto/all-articles.dto';
import { ArticleDataDto } from './dto/article-data.dto';
import { UpdateArticleDto } from './dto/update-article.dto';

@Injectable()
export class ArticleService {
  constructor(
    @InjectRepository(ArticleEntity)
    private readonly articleRepository: Repository<ArticleEntity>,
  ) {}

  async getAll(): Promise<AllArticlesDto> {
    const articles = await this.articleRepository.find({
      relations: ['user'],
    });
    return {
      message: 'Articles retrieved successfully',
      data: articles,
    };
  }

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

  async show(id: number): Promise<ArticleDataDto> {
    const article = await this.articleRepository.findOne({
      where: { id: id },
      relations: ['user'],
    });

    if (!article) throw new ConflictException('Article not found');

    return {
      message: 'Article data retrieved successfully',
      data: article,
    };
  }

  async update(id: number, data: UpdateArticleDto): Promise<ArticleDataDto> {
    const article = await this.articleRepository.findOne({
      where: { id: id },
      relations: ['user'],
    });

    if (!article) throw new ConflictException('Article not found');

    if (data.title) article.title = data.title;
    if (data.content) article.content = data.content;

    await this.articleRepository.update(id, article);

    return {
      message: 'Article updated successfully',
      data: article,
    };
  }

  async destroy(id: number): Promise<ArticleDataDto> {
    const article = await this.articleRepository.findOne({
      where: { id: id },
      relations: ['user'],
    });

    if (!article) throw new ConflictException('Article not found');

    await this.articleRepository.delete(id);

    return {
      message: 'Article deleted successfully',
      data: null,
    };
  }
}
