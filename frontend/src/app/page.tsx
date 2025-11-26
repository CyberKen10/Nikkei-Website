import Link from 'next/link';
import Topbar from '@/components/Topbar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Sidebar from '@/components/Sidebar';
import NewsCard from '@/components/NewsCard';
import { CATEGORIES, SAMPLE_NEWS, getFeaturedNews, getTrendingNews } from '@/lib/constants';

export default function Home() {
  const featuredNews = getFeaturedNews();
  const trendingNews = getTrendingNews();

  return (
    <>
      <Topbar trendingNews={trendingNews} />
      <Navbar categories={CATEGORIES} />

      <div className="container-fluid py-3">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              {featuredNews.length > 0 && <NewsCard news={featuredNews[0]} variant="large" />}
            </div>
            <div className="col-lg-4">
              <div className="d-flex align-items-center justify-content-between bg-light py-2 px-4 mb-3">
                <h3 className="m-0">Categories</h3>
              </div>
              {CATEGORIES.slice(0, 4).map((cat) => (
                <div key={cat.id} className="position-relative overflow-hidden mb-3" style={{ height: '80px' }}>
                  <img className="img-fluid w-100 h-100" src={cat.image} style={{ objectFit: 'cover' }} alt={cat.name} />
                  <Link href={`/category/${cat.slug}`} className="overlay align-items-center justify-content-center h4 m-0 text-white text-decoration-none" style={{ display: 'flex' }}>{cat.name}</Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid py-3">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="d-flex align-items-center justify-content-between bg-light py-2 px-4 mb-3">
                <h3 className="m-0">Latest News</h3>
                <Link href="/category/all" className="text-secondary">View All</Link>
              </div>
              <div className="row">
                {SAMPLE_NEWS.map((news) => (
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
