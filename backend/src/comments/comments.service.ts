import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comment } from './comment.entity';
import { CreateCommentDto } from './dto/comment.dto';

@Injectable()
export class CommentsService {
  constructor(
    @InjectRepository(Comment)
    private commentsRepository: Repository<Comment>,
  ) {}

  async findByNewsId(newsId: number): Promise<Comment[]> {
    return this.commentsRepository.find({
      where: { newsId, approved: true, parentId: null },
      relations: ['replies'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Comment> {
    const comment = await this.commentsRepository.findOne({ where: { id }, relations: ['replies'] });
    if (!comment) throw new NotFoundException(`Comment with ID ${id} not found`);
    return comment;
  }

  async create(createCommentDto: CreateCommentDto): Promise<Comment> {
    const comment = this.commentsRepository.create({ ...createCommentDto, approved: true });
    return this.commentsRepository.save(comment);
  }

  async approve(id: number): Promise<Comment> {
    const comment = await this.findOne(id);
    comment.approved = true;
    return this.commentsRepository.save(comment);
  }

  async remove(id: number): Promise<void> {
    const comment = await this.findOne(id);
    await this.commentsRepository.remove(comment);
  }
}

