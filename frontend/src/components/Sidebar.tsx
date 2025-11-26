'use client';

import Link from 'next/link';
import { useState } from 'react';
import { News, Category } from '@/types/news';

export default function Sidebar({ trendingNews = [], categories = [] }: { trendingNews?: News[]; categories?: Category[] }) {
  const [email, setEmail] = useState('');

  const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for subscribing to Nikkei Cuba newsletter!');
    setEmail('');
  };

  return (
    <div className="col-lg-4 pt-3 pt-lg-0">
      <div className="pb-3">
        <div className="bg-light py-2 px-4 mb-3"><h3 className="m-0">Follow Us</h3></div>
        <div className="d-flex mb-3">
          <a href="#" className="d-block w-50 py-2 px-3 text-white text-decoration-none mr-2" style={{ background: '#39569E' }}><small className="fab fa-facebook-f mr-2"></small><small>Facebook</small></a>
          <a href="#" className="d-block w-50 py-2 px-3 text-white text-decoration-none ml-2" style={{ background: '#52AAF4' }}><small className="fab fa-twitter mr-2"></small><small>Twitter</small></a>
        </div>
        <div className="d-flex mb-3">
          <a href="#" className="d-block w-50 py-2 px-3 text-white text-decoration-none mr-2" style={{ background: '#C8359D' }}><small className="fab fa-instagram mr-2"></small><small>Instagram</small></a>
          <a href="#" className="d-block w-50 py-2 px-3 text-white text-decoration-none ml-2" style={{ background: '#DC472E' }}><small className="fab fa-youtube mr-2"></small><small>YouTube</small></a>
        </div>
      </div>

      <div className="pb-3">
        <div className="bg-light py-2 px-4 mb-3"><h3 className="m-0">Newsletter</h3></div>
        <div className="bg-light text-center p-4 mb-3">
          <p>Subscribe to receive the latest news about the Nikkei Cuban community</p>
          <form onSubmit={handleSubscribe}>
            <div className="input-group">
              <input type="email" className="form-control" placeholder="Your Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <div className="input-group-append"><button type="submit" className="btn btn-primary">Subscribe</button></div>
            </div>
          </form>
        </div>
      </div>

      <div className="pb-3">
        <div className="bg-light py-2 px-4 mb-3"><h3 className="m-0">Trending</h3></div>
        {trendingNews.slice(0, 5).map((news) => (
          <div key={news.id} className="d-flex mb-3">
            <img src={news.image || 'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=100&h=100&fit=crop'} style={{ width: '100px', height: '100px', objectFit: 'cover' }} alt={news.title} />
            <div className="w-100 d-flex flex-column justify-content-center bg-light px-3" style={{ height: '100px' }}>
              <div className="mb-1" style={{ fontSize: '13px' }}>
                <Link href={`/category/${news.category?.slug}`}>{news.category?.name}</Link>
                <span className="px-1">/</span>
                <span>{formatDate(news.createdAt)}</span>
              </div>
              <Link className="h6 m-0" href={`/news/${news.slug}`}>{news.title}</Link>
            </div>
          </div>
        ))}
      </div>

      <div className="pb-3">
        <div className="bg-light py-2 px-4 mb-3"><h3 className="m-0">Categories</h3></div>
        <div className="d-flex flex-wrap m-n1">
          {categories.map((cat) => (
            <Link key={cat.id} href={`/category/${cat.slug}`} className="btn btn-sm btn-outline-secondary m-1">{cat.name}</Link>
          ))}
        </div>
      </div>

      <div className="pb-3">
        <div className="bg-light py-2 px-4 mb-3"><h3 className="m-0">About Nikkei</h3></div>
        <div className="bg-light p-3">
          <p className="mb-2">The Nikkei Cuban community represents the descendants of Japanese immigrants who arrived in Cuba starting in 1898.</p>
          <Link href="/about" className="btn btn-primary btn-sm">Learn More</Link>
        </div>
      </div>
    </div>
  );
}
