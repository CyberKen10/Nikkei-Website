import { Controller, Get, Post, Put, Delete, Body, Param, Query, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { NewsService } from './news.service';
import { News } from './news.entity';
import { CreateNewsDto, UpdateNewsDto } from './dto/news.dto';

@ApiTags('news')
@Controller('news')
export class NewsController {
  constructor(private readonly newsService: NewsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all news with pagination' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  findAll(@Query('page') page = 1, @Query('limit') limit = 10): Promise<{ data: News[]; total: number }> {
    return this.newsService.findAll(+page, +limit);
  }

  @Get('featured')
  @ApiOperation({ summary: 'Get featured news' })
  findFeatured(): Promise<News[]> {
    return this.newsService.findFeatured();
  }

  @Get('trending')
  @ApiOperation({ summary: 'Get trending news' })
  findTrending(): Promise<News[]> {
    return this.newsService.findTrending();
  }

  @Get('latest')
  @ApiOperation({ summary: 'Get latest news' })
  findLatest(@Query('limit') limit = 5): Promise<News[]> {
    return this.newsService.findLatest(+limit);
  }

  @Get('popular')
  @ApiOperation({ summary: 'Get popular news' })
  findPopular(@Query('limit') limit = 5): Promise<News[]> {
    return this.newsService.findPopular(+limit);
  }

  @Get('search')
  @ApiOperation({ summary: 'Search news' })
  search(@Query('q') query: string): Promise<News[]> {
    return this.newsService.search(query);
  }

  @Get('category/:slug')
  @ApiOperation({ summary: 'Get news by category' })
  findByCategory(@Param('slug') slug: string, @Query('page') page = 1, @Query('limit') limit = 10): Promise<{ data: News[]; total: number }> {
    return this.newsService.findByCategory(slug, +page, +limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a news article by ID' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<News> {
    return this.newsService.findOne(id);
  }

  @Get('slug/:slug')
  @ApiOperation({ summary: 'Get a news article by slug' })
  findBySlug(@Param('slug') slug: string): Promise<News> {
    return this.newsService.findBySlug(slug);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new news article' })
  create(@Body() createNewsDto: CreateNewsDto): Promise<News> {
    return this.newsService.create(createNewsDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a news article' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateNewsDto: UpdateNewsDto): Promise<News> {
    return this.newsService.update(id, updateNewsDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a news article' })
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.newsService.remove(id);
  }
}

