export interface News {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  category: Category;
  categoryId: number;
  author: string;
  createdAt: string;
  updatedAt: string;
  featured: boolean;
  trending: boolean;
  published: boolean;
  views: number;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: number;
  name: string;
  email: string;
  content: string;
  approved: boolean;
  newsId: number;
  parentId?: number;
  createdAt: string;
  replies?: Comment[];
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

// DTOs for creating/updating
export interface CreateNewsDto {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image?: string;
  author?: string;
  categoryId: number;
  featured?: boolean;
  trending?: boolean;
  published?: boolean;
}

export interface UpdateNewsDto extends Partial<CreateNewsDto> {}

export interface CreateCategoryDto {
  name: string;
  slug: string;
  description?: string;
  image?: string;
}

export interface UpdateCategoryDto extends Partial<CreateCategoryDto> {}

export interface CreateCommentDto {
  name: string;
  email: string;
  content: string;
  newsId: number;
  parentId?: number;
}

export interface CreateContactDto {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// API Response types
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
}

