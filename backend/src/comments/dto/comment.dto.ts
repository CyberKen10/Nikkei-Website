import { IsString, IsNotEmpty, IsEmail, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCommentDto {
  @ApiProperty({ description: 'Commenter name' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'Commenter email' })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ description: 'Comment content' })
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiProperty({ description: 'News article ID' })
  @IsNumber()
  @IsNotEmpty()
  newsId: number;

  @ApiProperty({ description: 'Parent comment ID (for replies)', required: false })
  @IsNumber()
  @IsOptional()
  parentId?: number;
}

