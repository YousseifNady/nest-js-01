import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { Repository } from 'typeorm';
import { AllUsersInterface } from './interfaces/all-users.interface';
import { CurrentAuthUserInterface } from './interfaces/current-auth-user.interface';
import { CreateUserDto } from './dto/create-user.dto';
import { UserInterface } from './interfaces/user.interface';
import { ArticleEntity } from '../article/entities/article.entity';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    @InjectRepository(ArticleEntity)
    private readonly articleRepository: Repository<ArticleEntity>,
  ) {}

  async getALlUsers(): Promise<AllUsersInterface> {
    const users = await this.userRepository.find({
      relations: ['articles'],
    });

    return {
      message: 'Users retrieved successfully',
      data: users,
    };
  }

  async getCurrentAuthenticatedUser(
    userId: number,
  ): Promise<CurrentAuthUserInterface> {
    const user: UserEntity | null = await this.userRepository.findOne({
      where: { id: userId },
      relations: ['articles'],
    });

    return {
      message: 'User data retrieved successfully',
      data: user,
    };
  }

  async store(data: CreateUserDto): Promise<UserInterface> {
    const existingUser = await this.userRepository.findOne({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    const user = new UserEntity();
    user.name = data.name;
    user.email = data.email;
    user.password = data.password;

    if (data.articles && data.articles.length > 0) {
      user.articles = data.articles.map((articleData) => {
        const article = new ArticleEntity();
        article.title = articleData.title;
        article.content = articleData.content;
        return article;
      });
    }
    const createdUser = await this.userRepository.save(user);

    const userWithArticles = await this.userRepository.findOne({
      where: { id: createdUser.id },
      relations: ['articles'],
    });

    return {
      message: 'User created successfully',
      data: userWithArticles,
    };
  }

  async show(id: number): Promise<UserInterface> {
    const user: UserEntity | null = await this.userRepository.findOne({
      where: { id: id },
      relations: ['articles'],
    });

    if (!user) {
      throw new ConflictException('User not found');
    }

    return {
      message: 'User data retrieved successfully',
      data: user,
    };
  }

  async update(id: number, data: UpdateUserDto): Promise<UserInterface> {
    const user = await this.userRepository.findOne({
      where: { id: id },
    });

    if (!user) {
      throw new ConflictException('User does not exists');
    }

    if (data.name) {
      user.name = data.name;
    }

    if (data.email) {
      user.email = data.email;
    }

    if (data.password) {
      user.password = data.password;
    }

    if (data.articles && data.articles.length > 0) {
      await this.articleRepository.delete({ user_id: user.id });

      user.articles = data.articles.map((articleData) => {
        const article = new ArticleEntity();
        article.title = articleData.title;
        article.content = articleData.content;
        return article;
      });
    }
    await this.userRepository.update(id, user);

    const userWithArticles = await this.userRepository.findOne({
      where: { id: id },
      relations: ['articles'],
    });

    return {
      message: 'User created successfully',
      data: userWithArticles,
    };
  }

  async delete(id: number): Promise<UserInterface> {
    const user = await this.userRepository.findOne({
      where: { id: id },
    });

    if (!user) {
      throw new ConflictException('User does not exists');
    }

    await this.articleRepository.delete({ user_id: id });
    await this.userRepository.delete({ id: id });

    return {
      message: 'User deleted successfully',
      data: null,
    };
  }
}
