import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ArticleService } from './article.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { UserEntity } from '../user/entities/user.entity';
import { CurrentUser } from '../auth/decorators/user.decorator';
import { AllArticlesDto } from './dto/all-articles.dto';
import { ArticleDataDto } from './dto/article-data.dto';
import { UpdateArticleDto } from './dto/update-article.dto';

@Controller('article')
@UseGuards(JwtAuthGuard)
export class ArticleController {
  constructor(private readonly articleService: ArticleService) {}

  @Get()
  async getAll(): Promise<AllArticlesDto> {
    return await this.articleService.getAll();
  }

  @Post()
  async create(
    @CurrentUser() user: UserEntity,
    @Body() data: CreateArticleDto,
  ) {
    return await this.articleService.store(user, data);
  }

  @Get(':id')
  async show(@Param('id') id: number): Promise<ArticleDataDto> {
    return await this.articleService.show(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: number,
    @Body() data: UpdateArticleDto,
  ): Promise<ArticleDataDto> {
    return await this.articleService.update(id, data);
  }

  @Delete(':id')
  async delete(@Param('id') id: number): Promise<ArticleDataDto> {
    return await this.articleService.destroy(id);
  }
}
