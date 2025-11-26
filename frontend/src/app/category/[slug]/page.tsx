'use client';

import Link from 'next/link';
import Topbar from '@/components/Topbar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Sidebar from '@/components/Sidebar';
import NewsCard from '@/components/NewsCard';
import { CATEGORIES, getCategoryBySlug } from '@/lib/constants';

// Extended news data for each category with relevant images
const categoryNewsData: Record<string, any[]> = {
  culture: [
    { id: 1, title: 'Traditional Japanese tea ceremony workshop in Santiago', slug: 'tea-ceremony-workshop', excerpt: 'Members of the Nikkei community share the art of Chado with new generations.', image: 'https://images.unsplash.com/photo-1545048702-79362596cdc9?w=500&h=280&fit=crop', category: CATEGORIES[0], createdAt: new Date().toISOString(), trending: true, content: '', categoryId: 1, author: 'Kenji Rodríguez', updatedAt: new Date().toISOString(), featured: false, published: true, views: 234 },
    { id: 2, title: 'Origami classes bring paper art to Cuban schools', slug: 'origami-classes-schools', excerpt: 'Children learn the ancient art of paper folding from Nikkei volunteers.', image: 'https://images.unsplash.com/photo-1614036634955-ae5e90f9b9eb?w=500&h=280&fit=crop', category: CATEGORIES[0], createdAt: new Date().toISOString(), trending: false, content: '', categoryId: 1, author: 'María Tanaka', updatedAt: new Date().toISOString(), featured: false, published: true, views: 189 },
    { id: 3, title: 'Calligraphy exhibition displays Shodo mastery', slug: 'calligraphy-exhibition', excerpt: 'Beautiful Japanese calligraphy works on display at the National Museum.', image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=500&h=280&fit=crop', category: CATEGORIES[0], createdAt: new Date().toISOString(), trending: true, content: '', categoryId: 1, author: 'Yuki Fernández', updatedAt: new Date().toISOString(), featured: false, published: true, views: 312 },
    { id: 4, title: 'Kimono fashion show celebrates traditional attire', slug: 'kimono-fashion-show', excerpt: 'A stunning display of traditional Japanese garments worn by Nikkei models.', image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=500&h=280&fit=crop', category: CATEGORIES[0], createdAt: new Date().toISOString(), trending: false, content: '', categoryId: 1, author: 'Ana Suzuki', updatedAt: new Date().toISOString(), featured: false, published: true, views: 267 },
  ],
  events: [
    { id: 1, title: 'Annual Obon Festival celebrates Japanese heritage in Havana', slug: 'obon-festival-2024', excerpt: 'The Nikkei Cuban community gathered to honor their ancestors.', image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=500&h=280&fit=crop', category: CATEGORIES[1], createdAt: new Date().toISOString(), trending: true, content: '', categoryId: 2, author: 'María Tanaka', updatedAt: new Date().toISOString(), featured: true, published: true, views: 1250 },
    { id: 2, title: 'Cherry Blossom Festival brings spring to Cuba', slug: 'cherry-blossom-festival', excerpt: 'Celebrating Hanami with the community in Havana parks.', image: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=500&h=280&fit=crop', category: CATEGORIES[1], createdAt: new Date().toISOString(), trending: true, content: '', categoryId: 2, author: 'Carlos Yamamoto', updatedAt: new Date().toISOString(), featured: false, published: true, views: 890 },
    { id: 3, title: 'New Year celebration: Oshogatsu in the Caribbean', slug: 'oshogatsu-celebration', excerpt: 'Traditional Japanese New Year festivities with a Cuban twist.', image: 'https://images.unsplash.com/photo-1492571350019-22de08371fd3?w=500&h=280&fit=crop', category: CATEGORIES[1], createdAt: new Date().toISOString(), trending: false, content: '', categoryId: 2, author: 'Kenji Rodríguez', updatedAt: new Date().toISOString(), featured: false, published: true, views: 567 },
    { id: 4, title: 'Tanabata Star Festival lights up Havana nights', slug: 'tanabata-festival', excerpt: 'Wishes written on colorful tanzaku papers decorate the venue.', image: 'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=500&h=280&fit=crop', category: CATEGORIES[1], createdAt: new Date().toISOString(), trending: true, content: '', categoryId: 2, author: 'Yuki Fernández', updatedAt: new Date().toISOString(), featured: false, published: true, views: 723 },
  ],
  history: [
    { id: 1, title: 'Japanese immigration to Cuba: 120 years of history', slug: 'japanese-immigration-history', excerpt: 'Exploring the journey of the first Japanese immigrants who arrived in 1898.', image: 'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=500&h=280&fit=crop', category: CATEGORIES[2], createdAt: new Date().toISOString(), trending: true, content: '', categoryId: 3, author: 'Carlos Yamamoto', updatedAt: new Date().toISOString(), featured: true, published: true, views: 980 },
    { id: 2, title: 'The story of Isla de la Juventud Japanese colony', slug: 'isla-juventud-colony', excerpt: 'How Japanese farmers transformed the Isle of Youth agriculture.', image: 'https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=500&h=280&fit=crop', category: CATEGORIES[2], createdAt: new Date().toISOString(), trending: true, content: '', categoryId: 3, author: 'Roberto Nakamura', updatedAt: new Date().toISOString(), featured: false, published: true, views: 645 },
    { id: 3, title: 'Nikkei heroes: Japanese-Cubans in the Revolution', slug: 'nikkei-revolution-heroes', excerpt: 'Stories of bravery from the Japanese-Cuban community.', image: 'https://images.unsplash.com/photo-1551524164-687a55dd1126?w=500&h=280&fit=crop', category: CATEGORIES[2], createdAt: new Date().toISOString(), trending: false, content: '', categoryId: 3, author: 'Ana Suzuki', updatedAt: new Date().toISOString(), featured: false, published: true, views: 432 },
    { id: 4, title: 'Preserving family histories: Oral tradition project', slug: 'oral-tradition-project', excerpt: 'Recording the memories of first-generation immigrants.', image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&h=280&fit=crop', category: CATEGORIES[2], createdAt: new Date().toISOString(), trending: false, content: '', categoryId: 3, author: 'María Tanaka', updatedAt: new Date().toISOString(), featured: false, published: true, views: 378 },
  ],
  community: [
    { id: 1, title: 'Nikkei Cuban Association opens new cultural center', slug: 'cultural-center-opening', excerpt: 'A new space dedicated to preserving Japanese-Cuban culture.', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=500&h=280&fit=crop', category: CATEGORIES[3], createdAt: new Date().toISOString(), trending: true, content: '', categoryId: 4, author: 'Ana Suzuki', updatedAt: new Date().toISOString(), featured: false, published: true, views: 623 },
    { id: 2, title: 'Youth exchange program connects Cuba and Japan', slug: 'youth-exchange-program', excerpt: 'Young Nikkei Cubans visit their ancestral homeland.', image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&h=280&fit=crop', category: CATEGORIES[3], createdAt: new Date().toISOString(), trending: true, content: '', categoryId: 4, author: 'Kenji Rodríguez', updatedAt: new Date().toISOString(), featured: false, published: true, views: 534 },
    { id: 3, title: 'Japanese language classes expand across Cuba', slug: 'japanese-language-classes', excerpt: 'Growing interest in learning Japanese among Cuban youth.', image: 'https://images.unsplash.com/photo-1580894894513-541e068a3e2b?w=500&h=280&fit=crop', category: CATEGORIES[3], createdAt: new Date().toISOString(), trending: false, content: '', categoryId: 4, author: 'Yuki Fernández', updatedAt: new Date().toISOString(), featured: false, published: true, views: 412 },
    { id: 4, title: 'Nikkei elders honored at community gathering', slug: 'elders-honored-gathering', excerpt: 'Celebrating the wisdom and contributions of our seniors.', image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=500&h=280&fit=crop', category: CATEGORIES[3], createdAt: new Date().toISOString(), trending: false, content: '', categoryId: 4, author: 'Carlos Yamamoto', updatedAt: new Date().toISOString(), featured: false, published: true, views: 289 },
  ],
  gastronomy: [
    { id: 1, title: 'Fusion cuisine: Japanese flavors meet Cuban ingredients', slug: 'nikkei-fusion-cuisine', excerpt: 'Nikkei chefs create unique dishes blending both cultures.', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&h=280&fit=crop', category: CATEGORIES[4], createdAt: new Date().toISOString(), trending: true, content: '', categoryId: 5, author: 'Roberto Nakamura', updatedAt: new Date().toISOString(), featured: true, published: true, views: 1105 },
    { id: 2, title: 'Sushi workshop teaches traditional techniques', slug: 'sushi-workshop', excerpt: 'Learn to make authentic sushi from master Nikkei chefs.', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=500&h=280&fit=crop', category: CATEGORIES[4], createdAt: new Date().toISOString(), trending: true, content: '', categoryId: 5, author: 'María Tanaka', updatedAt: new Date().toISOString(), featured: false, published: true, views: 876 },
    { id: 3, title: 'Miso and malanga: Unexpected culinary combinations', slug: 'miso-malanga-recipes', excerpt: 'Creative recipes that honor both Japanese and Cuban traditions.', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=500&h=280&fit=crop', category: CATEGORIES[4], createdAt: new Date().toISOString(), trending: false, content: '', categoryId: 5, author: 'Kenji Rodríguez', updatedAt: new Date().toISOString(), featured: false, published: true, views: 445 },
    { id: 4, title: 'Traditional Japanese sweets with tropical fruits', slug: 'japanese-sweets-tropical', excerpt: 'Wagashi reimagined with mango, guava, and papaya.', image: 'https://images.unsplash.com/photo-1558234469-50fc184d1cc9?w=500&h=280&fit=crop', category: CATEGORIES[4], createdAt: new Date().toISOString(), trending: true, content: '', categoryId: 5, author: 'Ana Suzuki', updatedAt: new Date().toISOString(), featured: false, published: true, views: 567 },
  ],
  traditions: [
    { id: 1, title: 'Ikebana exhibition showcases floral art mastery', slug: 'ikebana-exhibition', excerpt: 'The ancient Japanese art of flower arrangement in Havana.', image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500&h=280&fit=crop', category: CATEGORIES[5], createdAt: new Date().toISOString(), trending: true, content: '', categoryId: 6, author: 'Yuki Fernández', updatedAt: new Date().toISOString(), featured: false, published: true, views: 489 },
    { id: 2, title: 'Martial arts: Keeping Budo alive in Cuba', slug: 'martial-arts-budo', excerpt: 'Judo, Karate, and Kendo dojos thrive in the Nikkei community.', image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=500&h=280&fit=crop', category: CATEGORIES[5], createdAt: new Date().toISOString(), trending: true, content: '', categoryId: 6, author: 'Carlos Yamamoto', updatedAt: new Date().toISOString(), featured: false, published: true, views: 756 },
    { id: 3, title: 'Taiko drumming group performs at cultural festival', slug: 'taiko-drumming-performance', excerpt: 'The powerful sounds of Japanese drums echo through Havana.', image: 'https://images.unsplash.com/photo-1604011990235-0e9a4c520a5c?w=500&h=280&fit=crop', category: CATEGORIES[5], createdAt: new Date().toISOString(), trending: false, content: '', categoryId: 6, author: 'Roberto Nakamura', updatedAt: new Date().toISOString(), featured: false, published: true, views: 534 },
    { id: 4, title: 'Bonsai cultivation: Patience and artistry', slug: 'bonsai-cultivation', excerpt: 'Nikkei gardeners share their miniature tree masterpieces.', image: 'https://images.unsplash.com/photo-1567225591450-06036b3392a6?w=500&h=280&fit=crop', category: CATEGORIES[5], createdAt: new Date().toISOString(), trending: false, content: '', categoryId: 6, author: 'Kenji Rodríguez', updatedAt: new Date().toISOString(), featured: false, published: true, views: 423 },
  ],
};

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = getCategoryBySlug(params.slug);
  const categoryNews = categoryNewsData[params.slug] || categoryNewsData['culture'];
  const trendingNews = categoryNews.filter(n => n.trending);

  return (
    <>
      <Topbar trendingNews={trendingNews} />
      <Navbar categories={CATEGORIES} />

      <div className="container-fluid">
        <div className="container">
          <nav className="breadcrumb bg-transparent m-0 p-0">
            <Link className="breadcrumb-item" href="/">Home</Link>
            <span className="breadcrumb-item active">{category.name}</span>
          </nav>
        </div>
      </div>

      <div className="container-fluid py-3">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="d-flex align-items-center justify-content-between bg-light py-2 px-4 mb-3">
                <h3 className="m-0">{category.name}</h3>
                <span className="text-muted">{categoryNews.length} articles</span>
              </div>
              <div className="row">
                {categoryNews.map((news) => (
                  <div key={news.id} className="col-lg-6"><NewsCard news={news} variant="medium" /></div>
                ))}
              </div>
            </div>
            <Sidebar trendingNews={trendingNews} categories={CATEGORIES} />
          </div>
        </div>
      </div>

      <Footer categories={CATEGORIES} />
    </>
  );
}
