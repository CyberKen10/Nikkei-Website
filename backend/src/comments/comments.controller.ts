import { Controller, Get, Post, Delete, Body, Param, ParseIntPipe, Patch } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CommentsService } from './comments.service';
import { Comment } from './comment.entity';
import { CreateCommentDto } from './dto/comment.dto';

@ApiTags('comments')
@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Get('news/:newsId')
  @ApiOperation({ summary: 'Get comments for a news article' })
  findByNewsId(@Param('newsId', ParseIntPipe) newsId: number): Promise<Comment[]> {
    return this.commentsService.findByNewsId(newsId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a comment by ID' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Comment> {
    return this.commentsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new comment' })
  create(@Body() createCommentDto: CreateCommentDto): Promise<Comment> {
    return this.commentsService.create(createCommentDto);
  }

  @Patch(':id/approve')
  @ApiOperation({ summary: 'Approve a comment' })
  approve(@Param('id', ParseIntPipe) id: number): Promise<Comment> {
    return this.commentsService.approve(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a comment' })
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.commentsService.remove(id);
  }
}

