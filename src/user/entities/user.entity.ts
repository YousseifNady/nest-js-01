import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { IsEmail } from 'class-validator';
import * as argon2 from 'argon2';
import { Exclude } from 'class-transformer';
import { ArticleEntity } from '../../article/entities/article.entity';

@Entity('user')
export class UserEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  @IsEmail()
  email: string;

  @Column()
  @Exclude()
  password: string;

  @BeforeInsert()
  async hashedPassword() {
    this.password = await argon2.hash(this.password);
  }

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  @Exclude()
  created_at: Date;

  @BeforeInsert()
  createTimestamp() {
    this.created_at = new Date();
  }

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  @Exclude()
  update_at: Date;

  @BeforeInsert()
  @BeforeUpdate()
  updateTimestamp() {
    this.update_at = new Date();
  }

  @OneToMany(() => ArticleEntity, (article) => article.user, {
    cascade: true,
    eager: false,
  })
  articles: ArticleEntity[];
}
