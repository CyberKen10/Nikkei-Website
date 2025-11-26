import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn, JoinColumn } from 'typeorm';
import { Category } from '../categories/category.entity';
import { Comment } from '../comments/comment.entity';

@Entity('news')
export class News {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ unique: true })
  slug: string;

  @Column({ type: 'text' })
  excerpt: string;

  @Column({ type: 'text' })
  content: string;

  @Column({ nullable: true })
  image: string;

  @Column({ default: 'Admin' })
  author: string;

  @Column({ default: false })
  featured: boolean;

  @Column({ default: false })
  trending: boolean;

  @Column({ default: true })
  published: boolean;

  @Column({ default: 0 })
  views: number;

  @ManyToOne(() => Category, (category) => category.news, { eager: true })
  @JoinColumn({ name: 'categoryId' })
  category: Category;

  @Column()
  categoryId: number;

  @OneToMany(() => Comment, (comment) => comment.news)
  comments: Comment[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

