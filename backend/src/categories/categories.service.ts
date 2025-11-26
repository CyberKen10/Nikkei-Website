import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './category.entity';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/category.dto';

@Injectable()
export class CategoriesService implements OnModuleInit {
  constructor(
    @InjectRepository(Category)
    private categoriesRepository: Repository<Category>,
  ) {}

  async onModuleInit() {
    const count = await this.categoriesRepository.count();
    if (count === 0) {
      const defaultCategories = [
        { name: 'Culture', slug: 'culture', description: 'Japanese-Cuban cultural traditions, tea ceremonies, origami, calligraphy' },
        { name: 'Events', slug: 'events', description: 'Obon Festival, Tanabata, Oshogatsu, community gatherings' },
        { name: 'History', slug: 'history', description: 'Japanese immigration to Cuba, historical stories, family heritage' },
        { name: 'Community', slug: 'community', description: 'Nikkei Association news, youth programs, language classes' },
        { name: 'Gastronomy', slug: 'gastronomy', description: 'Nikkei fusion cuisine, traditional Japanese recipes, cooking workshops' },
        { name: 'Traditions', slug: 'traditions', description: 'Ikebana, martial arts, taiko drumming, bonsai cultivation' },
      ];

      for (const cat of defaultCategories) {
        await this.categoriesRepository.save(this.categoriesRepository.create(cat));
      }
    }
  }

  async findAll(): Promise<Category[]> {
    return this.categoriesRepository.find({ order: { name: 'ASC' } });
  }

  async findOne(id: number): Promise<Category> {
    const category = await this.categoriesRepository.findOne({ where: { id }, relations: ['news'] });
    if (!category) throw new NotFoundException(`Category with ID ${id} not found`);
    return category;
  }

  async findBySlug(slug: string): Promise<Category> {
    const category = await this.categoriesRepository.findOne({ where: { slug } });
    if (!category) throw new NotFoundException(`Category with slug ${slug} not found`);
    return category;
  }

  async create(createCategoryDto: CreateCategoryDto): Promise<Category> {
    const category = this.categoriesRepository.create(createCategoryDto);
    return this.categoriesRepository.save(category);
  }

  async update(id: number, updateCategoryDto: UpdateCategoryDto): Promise<Category> {
    const category = await this.findOne(id);
    Object.assign(category, updateCategoryDto);
    return this.categoriesRepository.save(category);
  }

  async remove(id: number): Promise<void> {
    const category = await this.findOne(id);
    await this.categoriesRepository.remove(category);
  }
}
