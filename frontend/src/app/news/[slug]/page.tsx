'use client';

import { useState } from 'react';
import Link from 'next/link';
import Topbar from '@/components/Topbar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Sidebar from '@/components/Sidebar';
import { CATEGORIES, SAMPLE_NEWS, getTrendingNews } from '@/lib/constants';

// Extended news details with relevant images
const newsDetails: Record<string, any> = {
  'obon-festival-havana-2024': {
    title: 'Annual Obon Festival celebrates Japanese heritage in Havana',
    image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=700&h=435&fit=crop',
    category: CATEGORIES[1],
    author: 'María Tanaka',
    date: 'November 15, 2024',
    content: `
      <p class="lead">The Nikkei Cuban community came together this weekend to celebrate the annual Obon Festival, one of the most important events in the Japanese cultural calendar.</p>
      
      <p>Obon, also known as the Festival of the Dead, is a time when Japanese families honor the spirits of their ancestors. For the Nikkei community in Cuba, it represents a vital connection to their Japanese heritage that has been maintained for over a century.</p>
      
      <h4>Traditional Bon Odori Dances</h4>
      <p>The highlight of the evening was the traditional Bon Odori dance, where participants dressed in colorful yukatas moved in synchronized circles around a central yagura tower. The rhythmic sounds of taiko drums and traditional Japanese music filled the air as dancers of all ages participated in this ancient ritual.</p>
      
      <h4>Lantern Ceremony</h4>
      <p>As night fell, the community gathered for the moving Toro Nagashi ceremony, where paper lanterns were lit and floated on water to guide the spirits of ancestors. Each lantern carried the names and prayers of family members, creating a beautiful spectacle of light and remembrance.</p>
      
      <h4>Community Unity</h4>
      <p>"This festival is not just about remembering those who came before us," said event organizer Kenji Rodríguez. "It's about celebrating our identity and passing these traditions to the next generation of Nikkei Cubans."</p>
      
      <p>The event also featured traditional Japanese food stalls, cultural exhibitions, and performances by local martial arts groups.</p>
    `
  },
  'japanese-immigration-cuba-history': {
    title: 'Japanese immigration to Cuba: 120 years of history',
    image: 'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=700&h=435&fit=crop',
    category: CATEGORIES[2],
    author: 'Carlos Yamamoto',
    date: 'November 10, 2024',
    content: `
      <p class="lead">Exploring the journey of the first Japanese immigrants who arrived in Cuba in 1898 and their lasting legacy in Cuban society.</p>
      
      <p>The first Japanese immigrants arrived in Cuba in 1898, during a period of significant political and economic change on the island. These pioneers were primarily young men seeking new opportunities far from their homeland.</p>
      
      <h4>Early Settlements</h4>
      <p>Many of the early Japanese settlers established themselves on the Isle of Pines (now Isle of Youth), where they became successful farmers. Their expertise in agriculture, particularly in growing citrus fruits and vegetables, contributed significantly to the local economy.</p>
      
      <h4>Building Community</h4>
      <p>Despite the challenges of language barriers and cultural differences, the Japanese immigrants formed tight-knit communities. They established schools, cultural associations, and maintained their traditions while also embracing their new Cuban homeland.</p>
      
      <h4>Legacy</h4>
      <p>Today, the descendants of these early immigrants – the Nikkei – continue to honor their ancestors' legacy. Through organizations like the Nikkei Cuban Association, they preserve Japanese traditions while celebrating their unique bicultural identity.</p>
    `
  },
  'tea-ceremony-workshop-santiago': {
    title: 'Traditional Japanese tea ceremony workshop in Santiago',
    image: 'https://images.unsplash.com/photo-1545048702-79362596cdc9?w=700&h=435&fit=crop',
    category: CATEGORIES[0],
    author: 'Kenji Rodríguez',
    date: 'November 12, 2024',
    content: `
      <p class="lead">Members of the Nikkei community share the art of Chado with new generations, preserving ancestral traditions.</p>
      
      <p>A traditional Japanese tea ceremony workshop was held in Santiago de Cuba, bringing together participants of all ages eager to learn this ancient practice.</p>
      
      <h4>The Art of Chado</h4>
      <p>Experienced tea masters guided participants through the intricate rituals of the tea ceremony, emphasizing the four principles: harmony (wa), respect (kei), purity (sei), and tranquility (jaku).</p>
      
      <p>Participants learned the proper way to prepare and serve matcha, the significance of each utensil, and the philosophical foundations that make Chado more than just a beverage preparation.</p>
    `
  },
  'nikkei-cultural-center-opening': {
    title: 'Nikkei Cuban Association opens new cultural center',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=700&h=435&fit=crop',
    category: CATEGORIES[3],
    author: 'Ana Suzuki',
    date: 'November 8, 2024',
    content: `
      <p class="lead">A new space dedicated to preserving and promoting Japanese-Cuban culture opens its doors in the heart of Havana.</p>
      
      <p>The Nikkei Cuban Association celebrated the grand opening of its new cultural center, a modern facility designed to serve as the heart of the community.</p>
      
      <h4>Facilities</h4>
      <p>The center features a library with Japanese literature, exhibition spaces for rotating cultural displays, and multipurpose rooms for workshops in traditional arts.</p>
      
      <p>Classes in origami, calligraphy, ikebana, and Japanese language will be offered regularly to community members and the public.</p>
    `
  },
  'nikkei-fusion-cuisine-cuba': {
    title: 'Fusion cuisine: When Japanese flavors meet Cuban ingredients',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=700&h=435&fit=crop',
    category: CATEGORIES[4],
    author: 'Roberto Nakamura',
    date: 'November 5, 2024',
    content: `
      <p class="lead">Discover how Nikkei chefs are creating unique dishes that blend Japanese techniques with tropical Cuban products.</p>
      
      <p>Nikkei cuisine represents the beautiful fusion of Japanese culinary traditions with Latin American ingredients and flavors.</p>
      
      <h4>Creative Combinations</h4>
      <p>Local chefs are experimenting with combinations that bring together Japanese techniques like sushi-making and tempura with Cuban ingredients like plantains, yuca, and tropical fruits.</p>
      
      <p>The result is a unique gastronomic experience that tells the story of cultural exchange and creativity.</p>
    `
  },
  'ikebana-exhibition-havana': {
    title: 'Ikebana exhibition showcases floral art mastery',
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700&h=435&fit=crop',
    category: CATEGORIES[5],
    author: 'Yuki Fernández',
    date: 'November 3, 2024',
    content: `
      <p class="lead">The ancient Japanese art of flower arrangement comes to life in a stunning exhibition featuring works by local Nikkei artists.</p>
      
      <p>An extraordinary ikebana exhibition opened in Havana, showcasing the delicate balance between nature and artistry.</p>
      
      <h4>Various Styles</h4>
      <p>The exhibition features various schools of ikebana, from the traditional Ikenobo style to more modern interpretations, all created by talented members of the Nikkei community.</p>
      
      <p>Visitors can appreciate how Cuban tropical flowers are incorporated into traditional Japanese arrangements.</p>
    `
  },
};

export default function NewsPage({ params }: { params: { slug: string } }) {
  const [comment, setComment] = useState({ name: '', email: '', content: '' });
  
  const foundNews = SAMPLE_NEWS.find(n => n.slug === params.slug);
  const news = newsDetails[params.slug] || {
    title: foundNews?.title || 'News Article',
    image: foundNews?.image || 'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=700&h=435&fit=crop',
    category: foundNews?.category || CATEGORIES[0],
    author: foundNews?.author || 'Nikkei Cuba Staff',
    date: 'November 2024',
    content: foundNews?.content || '<p>Full article content coming soon...</p>'
  };

  const trendingNews = getTrendingNews();

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Comment submitted:', comment);
    alert('Thank you for your comment! It will be reviewed and published soon.');
    setComment({ name: '', email: '', content: '' });
  };

  return (
    <>
      <Topbar trendingNews={trendingNews} />
      <Navbar categories={CATEGORIES} />

      <div className="container-fluid">
        <div className="container">
          <nav className="breadcrumb bg-transparent m-0 p-0">
            <Link className="breadcrumb-item" href="/">Home</Link>
            <Link className="breadcrumb-item" href={`/category/${news.category.slug}`}>{news.category.name}</Link>
            <span className="breadcrumb-item active">{news.title.substring(0, 30)}...</span>
          </nav>
        </div>
      </div>

      <div className="container-fluid py-3">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="position-relative mb-3">
                <img className="img-fluid w-100" src={news.image} style={{ objectFit: 'cover' }} alt={news.title} />
                <div className="overlay position-relative bg-light">
                  <div className="mb-3">
                    <Link href={`/category/${news.category.slug}`} className="badge badge-primary text-uppercase px-2 mr-2" style={{ fontSize: '14px' }}>{news.category.name}</Link>
                  </div>
                  <h2 className="mb-3">{news.title}</h2>
                  <div className="d-flex mb-3 text-muted">
                    <small className="mr-3"><i className="fa fa-user mr-2"></i>{news.author}</small>
                    <small className="mr-3"><i className="fa fa-calendar mr-2"></i>{news.date}</small>
                    <small><i className="fa fa-eye mr-2"></i>Views</small>
                  </div>
                  <div dangerouslySetInnerHTML={{ __html: news.content }} />
                </div>
              </div>

              {/* Related News */}
              <div className="bg-light py-2 px-4 mb-3"><h4 className="m-0">Related Articles</h4></div>
              <div className="row">
                {SAMPLE_NEWS.filter(n => n.category.slug === news.category.slug).slice(0, 2).map(related => (
                  <div key={related.id} className="col-md-6">
                    <div className="position-relative mb-3">
                      <img className="img-fluid w-100" src={related.image} style={{ height: '150px', objectFit: 'cover' }} alt={related.title} />
                      <div className="bg-light p-3">
                        <Link href={`/news/${related.slug}`} className="h5 text-dark">{related.title}</Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Comments Section */}
              <div className="bg-light py-2 px-4 mb-3"><h4 className="m-0">Leave a Comment</h4></div>
              <div className="bg-light p-4">
                <form onSubmit={handleCommentSubmit}>
                  <div className="form-row">
                    <div className="col-sm-6 mb-3">
                      <input type="text" className="form-control" placeholder="Your Name" value={comment.name} onChange={(e) => setComment({ ...comment, name: e.target.value })} required />
                    </div>
                    <div className="col-sm-6 mb-3">
                      <input type="email" className="form-control" placeholder="Your Email" value={comment.email} onChange={(e) => setComment({ ...comment, email: e.target.value })} required />
                    </div>
                  </div>
                  <div className="mb-3">
                    <textarea className="form-control" rows={4} placeholder="Your Comment" value={comment.content} onChange={(e) => setComment({ ...comment, content: e.target.value })} required></textarea>
                  </div>
                  <button className="btn btn-primary" type="submit">Post Comment</button>
                </form>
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
