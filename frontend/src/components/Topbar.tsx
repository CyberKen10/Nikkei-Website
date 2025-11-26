'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { News } from '@/types/news';

export default function Topbar({ trendingNews = [] }: { trendingNews?: News[] }) {
  const [currentDate, setCurrentDate] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);

  useEffect(() => {
    if (trendingNews.length > 1) {
      const interval = setInterval(() => setCurrentIndex((prev) => (prev + 1) % trendingNews.length), 3000);
      return () => clearInterval(interval);
    }
  }, [trendingNews.length]);

  return (
    <div className="container-fluid">
      <div className="row align-items-center bg-light px-lg-5">
        <div className="col-12 col-md-8">
          <div className="d-flex justify-content-between">
            <div className="bg-primary text-white text-center py-2" style={{ width: '100px' }}>Trending</div>
            <div className="position-relative d-inline-flex align-items-center ml-3" style={{ width: 'calc(100% - 100px)', paddingLeft: '10px' }}>
              {trendingNews.length > 0 && (
                <div className="text-truncate">
                  <Link href={/news/} className="text-secondary">
                    {trendingNews[currentIndex]?.title}
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="col-md-4 text-right d-none d-md-block">{currentDate}</div>
      </div>
      <div className="row align-items-center py-3 px-lg-5">
        <div className="col-lg-4">
          <Link href="/" className="navbar-brand d-none d-lg-block">
            <div className="brand-logo">
              <img src="/images/logo.png" alt="Nikkei Logo" />
              <h1 className="m-0 text-uppercase">
                <span className="text-primary">Nik</span><span className="text-blue">kei</span>
              </h1>
            </div>
          </Link>
        </div>
        <div className="col-lg-8 text-center text-lg-right">
          <img className="img-fluid" src="/images/ads-700x70.jpg" alt="Ad" 
          style={{ 
            width: '700px',
            height: '90px',
          }}/>
        </div>
      </div>
    </div>
  );
}
