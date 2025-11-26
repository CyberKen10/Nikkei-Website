import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { News } from './news.entity';
import { CreateNewsDto, UpdateNewsDto } from './dto/news.dto';
import { CategoriesService } from '../categories/categories.service';

@Injectable()
export class NewsService implements OnModuleInit {
  constructor(
    @InjectRepository(News)
    private newsRepository: Repository<News>,
    private categoriesService: CategoriesService,
  ) {}

  async onModuleInit() {
    const count = await this.newsRepository.count();
    if (count === 0) {
      const categories = await this.categoriesService.findAll();
      if (categories.length > 0) {
        // Find categories by slug
        const findCat = (slug: string) => categories.find(c => c.slug === slug) || categories[0];
        
        const sampleNews = [
          {
            title: 'Annual Obon Festival celebrates Japanese heritage in Havana',
            slug: 'obon-festival-havana-2024',
            excerpt: 'The Nikkei Cuban community gathered to honor their ancestors in the traditional Obon celebration, featuring bon odori dances and lantern ceremonies.',
            content: `<p>The Nikkei Cuban community came together this weekend to celebrate the annual Obon Festival, one of the most important events in the Japanese cultural calendar.</p>
            <p>Obon, also known as the Festival of the Dead, is a time when Japanese families honor the spirits of their ancestors. For the Nikkei community in Cuba, it represents a vital connection to their Japanese heritage.</p>
            <h4>Traditional Bon Odori Dances</h4>
            <p>The highlight of the evening was the traditional Bon Odori dance, where participants dressed in colorful yukatas moved in synchronized circles around a central yagura tower.</p>`,
            image: '/images/news-700x435-1.jpg',
            categoryId: findCat('events').id,
            featured: true,
            trending: true,
            author: 'María Tanaka',
          },
          {
            title: 'Japanese immigration to Cuba: 120 years of history',
            slug: 'japanese-immigration-cuba-history',
            excerpt: 'Exploring the journey of the first Japanese immigrants who arrived in Cuba in 1898 and their lasting legacy in Cuban society.',
            content: `<p>The first Japanese immigrants arrived in Cuba in 1898, seeking new opportunities in the Caribbean island.</p>
            <p>Over the following decades, they established communities across Cuba, particularly in Havana and the Isle of Youth, where they contributed significantly to agriculture and commerce.</p>
            <p>Today, the Nikkei Cuban community numbers several thousand descendants who proudly maintain their Japanese heritage while embracing their Cuban identity.</p>`,
            image: '/images/news-700x435-2.jpg',
            categoryId: findCat('history').id,
            featured: true,
            trending: true,
            author: 'Carlos Yamamoto',
          },
          {
            title: 'Traditional Japanese tea ceremony workshop in Santiago',
            slug: 'tea-ceremony-workshop-santiago',
            excerpt: 'Members of the Nikkei community share the art of Chado with new generations, preserving ancestral traditions.',
            content: `<p>The ancient art of the Japanese tea ceremony, known as Chado or "the way of tea," was shared with new generations at a special workshop in Santiago de Cuba.</p>
            <p>Master practitioners demonstrated the precise movements and deep philosophy behind this meditative practice.</p>`,
            image: '/images/news-500x280-1.jpg',
            categoryId: findCat('culture').id,
            featured: true,
            trending: false,
            author: 'Kenji Rodríguez',
          },
          {
            title: 'Nikkei Cuban Association opens new cultural center',
            slug: 'nikkei-cultural-center-opening',
            excerpt: 'A new space dedicated to preserving and promoting Japanese-Cuban culture opens its doors in the heart of Havana.',
            content: `<p>The Nikkei Cuban Association inaugurated its new cultural center in Havana, providing a dedicated space for community activities, language classes, and cultural events.</p>
            <p>The center features a library with Japanese literature, a tatami room for traditional activities, and exhibition spaces.</p>`,
            image: '/images/news-500x280-2.jpg',
            categoryId: findCat('community').id,
            featured: false,
            trending: true,
            author: 'Ana Suzuki',
          },
          {
            title: 'Fusion cuisine: When Japanese flavors meet Cuban ingredients',
            slug: 'nikkei-fusion-cuisine-cuba',
            excerpt: 'Discover how Nikkei chefs are creating unique dishes that blend Japanese techniques with tropical Cuban products.',
            content: `<p>Nikkei cuisine in Cuba represents a beautiful fusion of Japanese culinary traditions with local Cuban ingredients.</p>
            <p>Chefs are creating innovative dishes like miso-marinated pork with mojo criollo, sushi rolls with tropical fruits, and tempura made with local vegetables.</p>`,
            image: '/images/news-500x280-3.jpg',
            categoryId: findCat('gastronomy').id,
            featured: true,
            trending: true,
            author: 'Roberto Nakamura',
          },
          {
            title: 'Ikebana exhibition showcases floral art mastery',
            slug: 'ikebana-exhibition-havana',
            excerpt: 'The ancient Japanese art of flower arrangement comes to life in a stunning exhibition featuring works by local Nikkei artists.',
            content: `<p>A beautiful exhibition of Ikebana, the Japanese art of flower arrangement, opened at the National Museum featuring works by members of the Nikkei community.</p>
            <p>The exhibition demonstrates how this traditional art form has been adapted using Cuban tropical flowers and plants.</p>`,
            image: '/images/news-500x280-4.jpg',
            categoryId: findCat('traditions').id,
            featured: false,
            trending: true,
            author: 'Yuki Fernández',
          },
        ];

        for (const news of sampleNews) {
          await this.newsRepository.save(this.newsRepository.create(news));
        }
      }
    }
  }

  async findAll(page = 1, limit = 10): Promise<{ data: News[]; total: number }> {
    const [data, total] = await this.newsRepository.findAndCount({
      where: { published: true },
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
      relations: ['category'],
    });
    return { data, total };
  }

  async findOne(id: number): Promise<News> {
    const news = await this.newsRepository.findOne({ where: { id }, relations: ['category', 'comments'] });
    if (!news) throw new NotFoundException(`News with ID ${id} not found`);
    news.views += 1;
    await this.newsRepository.save(news);
    return news;
  }

  async findBySlug(slug: string): Promise<News> {
    const news = await this.newsRepository.findOne({ where: { slug }, relations: ['category', 'comments'] });
    if (!news) throw new NotFoundException(`News with slug ${slug} not found`);
    news.views += 1;
    await this.newsRepository.save(news);
    return news;
  }

  async findFeatured(): Promise<News[]> {
    return this.newsRepository.find({ 
      where: { featured: true, published: true }, 
      order: { createdAt: 'DESC' }, 
      take: 10,
      relations: ['category'],
    });
  }

  async findTrending(): Promise<News[]> {
    return this.newsRepository.find({ 
      where: { trending: true, published: true }, 
      order: { views: 'DESC' }, 
      take: 10,
      relations: ['category'],
    });
  }

  async findLatest(limit = 5): Promise<News[]> {
    return this.newsRepository.find({ 
      where: { published: true }, 
      order: { createdAt: 'DESC' }, 
      take: limit,
      relations: ['category'],
    });
  }

  async findPopular(limit = 5): Promise<News[]> {
    return this.newsRepository.find({ 
      where: { published: true }, 
      order: { views: 'DESC' }, 
      take: limit,
      relations: ['category'],
    });
  }

  async findByCategory(categorySlug: string, page = 1, limit = 10): Promise<{ data: News[]; total: number }> {
    const category = await this.categoriesService.findBySlug(categorySlug);
    const [data, total] = await this.newsRepository.findAndCount({
      where: { categoryId: category.id, published: true },
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
      relations: ['category'],
    });
    return { data, total };
  }

  async search(query: string): Promise<News[]> {
    return this.newsRepository.find({
      where: [
        { title: Like(`%${query}%`), published: true }, 
        { excerpt: Like(`%${query}%`), published: true }
      ],
      order: { createdAt: 'DESC' },
      take: 20,
      relations: ['category'],
    });
  }

  async create(createNewsDto: CreateNewsDto): Promise<News> {
    return this.newsRepository.save(this.newsRepository.create(createNewsDto));
  }

  async update(id: number, updateNewsDto: UpdateNewsDto): Promise<News> {
    const news = await this.findOne(id);
    Object.assign(news, updateNewsDto);
    return this.newsRepository.save(news);
  }

  async remove(id: number): Promise<void> {
    const news = await this.findOne(id);
    await this.newsRepository.remove(news);
  }
}
