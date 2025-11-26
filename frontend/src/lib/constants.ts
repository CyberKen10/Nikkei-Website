// Shared constants between frontend mock data and backend
// These should match the backend seed data

export const CATEGORIES = [
  { id: 1, name: 'Culture', slug: 'culture', description: 'Japanese-Cuban cultural traditions, tea ceremonies, origami, calligraphy', image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=500&h=80&fit=crop', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 2, name: 'Events', slug: 'events', description: 'Obon Festival, Tanabata, Oshogatsu, community gatherings', image: 'https://images.unsplash.com/photo-1492571350019-22de08371fd3?w=500&h=80&fit=crop', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 3, name: 'History', slug: 'history', description: 'Japanese immigration to Cuba, historical stories, family heritage', image: 'https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=500&h=80&fit=crop', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 4, name: 'Community', slug: 'community', description: 'Nikkei Association news, youth programs, language classes', image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&h=80&fit=crop', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 5, name: 'Gastronomy', slug: 'gastronomy', description: 'Nikkei fusion cuisine, traditional Japanese recipes, cooking workshops', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=500&h=80&fit=crop', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 6, name: 'Traditions', slug: 'traditions', description: 'Ikebana, martial arts, taiko drumming, bonsai cultivation', image: 'https://images.unsplash.com/photo-1604011990235-0e9a4c520a5c?w=500&h=80&fit=crop', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
];

export const SAMPLE_NEWS = [
  { 
    id: 1, 
    title: 'Annual Obon Festival celebrates Japanese heritage in Havana', 
    slug: 'obon-festival-havana-2024', 
    excerpt: 'The Nikkei Cuban community gathered to honor their ancestors in the traditional Obon celebration, featuring bon odori dances and lantern ceremonies.', 
    content: 'The Obon Festival, one of the most important celebrations in Japanese culture, was held in Havana with great success. Community members from across Cuba gathered to honor their ancestors through traditional bon odori dances, paper lantern ceremonies, and offerings. The event featured live taiko drumming performances, traditional Japanese food stalls, and cultural exhibitions showcasing the rich heritage of the Nikkei Cuban community.',
    image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=700&h=435&fit=crop', 
    category: CATEGORIES[1],
    categoryId: 2,
    author: 'María Tanaka',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    featured: true, 
    trending: true,
    published: true,
    views: 1250
  },
  { 
    id: 2, 
    title: 'Japanese immigration to Cuba: 120 years of history', 
    slug: 'japanese-immigration-cuba-history', 
    excerpt: 'Exploring the journey of the first Japanese immigrants who arrived in Cuba in 1898 and their lasting legacy in Cuban society.', 
    content: 'The history of Japanese immigration to Cuba began in 1898 when the first group of workers arrived seeking new opportunities. Over the decades, these immigrants established businesses, formed families, and integrated into Cuban society while maintaining their cultural traditions. Today, the Nikkei community continues to celebrate this rich heritage, preserving stories of resilience and adaptation across generations.',
    image: 'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=700&h=435&fit=crop', 
    category: CATEGORIES[2],
    categoryId: 3,
    author: 'Carlos Yamamoto',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    featured: true, 
    trending: true,
    published: true,
    views: 980
  },
  { 
    id: 3, 
    title: 'Traditional Japanese tea ceremony workshop in Santiago', 
    slug: 'tea-ceremony-workshop-santiago', 
    excerpt: 'Members of the Nikkei community share the art of Chado with new generations, preserving ancestral traditions.', 
    content: 'A traditional Japanese tea ceremony workshop was held in Santiago de Cuba, bringing together participants of all ages. Experienced practitioners taught the intricate rituals of Chado, emphasizing the philosophy of harmony, respect, purity, and tranquility that underlies this ancient art form. Participants learned about the significance of each movement and the cultural values embedded in the tea ceremony.',
    image: 'https://images.unsplash.com/photo-1545048702-79362596cdc9?w=500&h=280&fit=crop', 
    category: CATEGORIES[0],
    categoryId: 1,
    author: 'Kenji Rodríguez',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    featured: true, 
    trending: false,
    published: true,
    views: 756
  },
  { 
    id: 4, 
    title: 'Nikkei Cuban Association opens new cultural center', 
    slug: 'nikkei-cultural-center-opening', 
    excerpt: 'A new space dedicated to preserving and promoting Japanese-Cuban culture opens its doors in the heart of Havana.', 
    content: 'The Nikkei Cuban Association celebrated the grand opening of its new cultural center in Havana. This state-of-the-art facility will serve as a hub for cultural activities, language classes, and community gatherings. The center features a library with Japanese literature, exhibition spaces, and rooms for workshops in traditional arts such as origami, calligraphy, and ikebana.',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=500&h=280&fit=crop', 
    category: CATEGORIES[3],
    categoryId: 4,
    author: 'Ana Suzuki',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    featured: false, 
    trending: true,
    published: true,
    views: 623
  },
  { 
    id: 5, 
    title: 'Fusion cuisine: When Japanese flavors meet Cuban ingredients', 
    slug: 'nikkei-fusion-cuisine-cuba', 
    excerpt: 'Discover how Nikkei chefs are creating unique dishes that blend Japanese techniques with tropical Cuban products.', 
    content: 'Nikkei cuisine, the fusion of Japanese and Latin American culinary traditions, is flourishing in Cuba. Local chefs are experimenting with combinations that bring together Japanese techniques like sushi-making and tempura with Cuban ingredients like plantains, yuca, and tropical fruits. The result is a unique gastronomic experience that tells the story of cultural exchange and creativity.',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&h=280&fit=crop', 
    category: CATEGORIES[4],
    categoryId: 5,
    author: 'Roberto Nakamura',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    featured: true, 
    trending: true,
    published: true,
    views: 1105
  },
  { 
    id: 6, 
    title: 'Ikebana exhibition showcases floral art mastery', 
    slug: 'ikebana-exhibition-havana', 
    excerpt: 'The ancient Japanese art of flower arrangement comes to life in a stunning exhibition featuring works by local Nikkei artists.', 
    content: 'An extraordinary ikebana exhibition opened in Havana, featuring stunning floral arrangements created by members of the Nikkei community. The exhibition showcases various schools of ikebana, from the traditional Ikenobo style to more modern interpretations. Visitors can appreciate the delicate balance between nature and artistry that defines this centuries-old practice.',
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500&h=280&fit=crop', 
    category: CATEGORIES[5],
    categoryId: 6,
    author: 'Yuki Fernández',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    featured: false, 
    trending: true,
    published: true,
    views: 489
  },
];

// Helper to get category by slug
export const getCategoryBySlug = (slug: string) => 
  CATEGORIES.find(c => c.slug === slug) || CATEGORIES[0];

// Helper to get news by category
export const getNewsByCategory = (slug: string) => 
  SAMPLE_NEWS.filter(n => n.category.slug === slug);

// Helper to get featured news
export const getFeaturedNews = () => 
  SAMPLE_NEWS.filter(n => n.featured);

// Helper to get trending news
export const getTrendingNews = () => 
  SAMPLE_NEWS.filter(n => n.trending);

