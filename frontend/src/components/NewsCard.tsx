import Link from 'next/link';
import { News } from '@/types/news';

// Fallback images for when no image is provided
const FALLBACK_IMAGES = {
  horizontal: 'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=100&h=100&fit=crop',
  large: 'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=700&h=435&fit=crop',
  medium: 'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=500&h=280&fit=crop',
};

export default function NewsCard({ news, variant = 'medium' }: { news: News; variant?: 'large' | 'medium' | 'small' | 'horizontal' }) {
  const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  if (variant === 'horizontal') {
    return (
      <div className="d-flex mb-3">
        <img src={news.image || FALLBACK_IMAGES.horizontal} style={{ width: '100px', height: '100px', objectFit: 'cover' }} alt={news.title} />
        <div className="w-100 d-flex flex-column justify-content-center bg-light px-3" style={{ height: '100px' }}>
          <div className="mb-1" style={{ fontSize: '13px' }}>
            <Link href={`/category/${news.category?.slug}`}>{news.category?.name}</Link>
            <span className="px-1">/</span><span>{formatDate(news.createdAt)}</span>
          </div>
          <Link className="h6 m-0" href={`/news/${news.slug}`}>{news.title}</Link>
        </div>
      </div>
    );
  }

  if (variant === 'large') {
    return (
      <div className="position-relative overflow-hidden" style={{ height: '435px' }}>
        <img className="img-fluid h-100" src={news.image || FALLBACK_IMAGES.large} style={{ objectFit: 'cover', width: '100%' }} alt={news.title} />
        <div className="overlay">
          <div className="mb-1">
            <Link className="text-white" href={`/category/${news.category?.slug}`}>{news.category?.name}</Link>
            <span className="px-2 text-white">/</span>
            <span className="text-white">{formatDate(news.createdAt)}</span>
          </div>
          <Link className="h2 m-0 text-white font-weight-bold" href={`/news/${news.slug}`}>{news.title}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="position-relative mb-3">
      <img className="img-fluid w-100" src={news.image || FALLBACK_IMAGES.medium} style={{ objectFit: 'cover' }} alt={news.title} />
      <div className="overlay position-relative bg-light">
        <div className="mb-2" style={{ fontSize: '14px' }}>
          <Link href={`/category/${news.category?.slug}`}>{news.category?.name}</Link>
          <span className="px-1">/</span><span>{formatDate(news.createdAt)}</span>
        </div>
        <Link className="h4" href={`/news/${news.slug}`}>{news.title}</Link>
        <p className="m-0">{news.excerpt}</p>
      </div>
    </div>
  );
}
