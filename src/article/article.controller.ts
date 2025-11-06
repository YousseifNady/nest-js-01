import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ArticleService } from './article.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { UserEntity } from '../user/entities/user.entity';
import { CurrentUser } from '../auth/decorators/user.decorator';

@Controller('article')
@UseGuards(JwtAuthGuard)
export class ArticleController {
  constructor(private readonly articleService: ArticleService) {}

  @Post()
  async create(
    @CurrentUser() user: UserEntity,
    @Body() data: CreateArticleDto,
  ) {
    return await this.articleService.store(user, data);
  }
}
