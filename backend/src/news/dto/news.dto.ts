import { IsString, IsNotEmpty, IsOptional, IsBoolean, IsNumber } from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';

export class CreateNewsDto {
  @ApiProperty({ description: 'News title' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ description: 'News slug (URL-friendly)' })
  @IsString()
  @IsNotEmpty()
  slug: string;

  @ApiProperty({ description: 'News excerpt/summary' })
  @IsString()
  @IsNotEmpty()
  excerpt: string;

  @ApiProperty({ description: 'News content (HTML)' })
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiProperty({ description: 'News image URL', required: false })
  @IsString()
  @IsOptional()
  image?: string;

  @ApiProperty({ description: 'Author name', required: false })
  @IsString()
  @IsOptional()
  author?: string;

  @ApiProperty({ description: 'Category ID' })
  @IsNumber()
  @IsNotEmpty()
  categoryId: number;

  @ApiProperty({ description: 'Is featured news', required: false })
  @IsBoolean()
  @IsOptional()
  featured?: boolean;

  @ApiProperty({ description: 'Is trending news', required: false })
  @IsBoolean()
  @IsOptional()
  trending?: boolean;

  @ApiProperty({ description: 'Is published', required: false })
  @IsBoolean()
  @IsOptional()
  published?: boolean;
}

export class UpdateNewsDto extends PartialType(CreateNewsDto) {}

