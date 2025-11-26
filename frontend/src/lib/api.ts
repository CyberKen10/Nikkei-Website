import {
  News,
  Category,
  Comment,
  CreateCommentDto,
  CreateContactDto,
  PaginatedResponse,
} from '@/types/news';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  try {
    const res = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: { 
        'Content-Type': 'application/json', 
        ...options?.headers 
      },
    });
    
    if (!res.ok) {
      throw new Error(`API Error: ${res.status}`);
    }
    
    return res.json();
  } catch (error) {
    console.error('API fetch error:', error);
    throw error;
  }
}

// News endpoints
export const getNews = (page = 1, limit = 10) => 
  fetchAPI<PaginatedResponse<News>>(`/news?page=${page}&limit=${limit}`);

export const getNewsById = (id: number) => 
  fetchAPI<News>(`/news/${id}`);

export const getNewsBySlug = (slug: string) => 
  fetchAPI<News>(`/news/slug/${slug}`);

export const getFeaturedNews = () => 
  fetchAPI<News[]>('/news/featured');

export const getTrendingNews = () => 
  fetchAPI<News[]>('/news/trending');

export const getLatestNews = (limit = 5) => 
  fetchAPI<News[]>(`/news/latest?limit=${limit}`);

export const getPopularNews = (limit = 5) => 
  fetchAPI<News[]>(`/news/popular?limit=${limit}`);

export const getNewsByCategory = (slug: string, page = 1, limit = 10) => 
  fetchAPI<PaginatedResponse<News>>(`/news/category/${slug}?page=${page}&limit=${limit}`);

export const searchNews = (query: string) => 
  fetchAPI<News[]>(`/news/search?q=${encodeURIComponent(query)}`);

// Categories endpoints
export const getCategories = () => 
  fetchAPI<Category[]>('/categories');

export const getCategoryBySlug = (slug: string) => 
  fetchAPI<Category>(`/categories/slug/${slug}`);

// Comments endpoints
export const getCommentsByNewsId = (newsId: number) => 
  fetchAPI<Comment[]>(`/comments/news/${newsId}`);

export const createComment = (data: CreateCommentDto) => 
  fetchAPI<Comment>('/comments', { 
    method: 'POST', 
    body: JSON.stringify(data) 
  });

// Contact endpoint
export const sendContactMessage = (data: CreateContactDto) => 
  fetchAPI<{ success: boolean }>('/contact', { 
    method: 'POST', 
    body: JSON.stringify(data) 
  });
