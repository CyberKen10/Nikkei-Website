'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { Category } from '@/types/news';

export default function Navbar({ categories = [] }: { categories?: Category[] }) {
  const pathname = usePathname();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
  };

  const handleCategoryClick = (slug: string) => {
    setIsDropdownOpen(false);
    router.push(`/category/${slug}`);
  };

  return (
    <div className="container-fluid p-0 mb-3">
      <nav className="navbar navbar-expand-lg bg-light navbar-light py-2 py-lg-0 px-lg-5">
        <Link href="/" className="navbar-brand d-block d-lg-none">
          <div className="brand-logo">
            <img src="/images/logo.png" alt="Nikkei Logo" style={{ height: '40px' }} />
            <h1 className="m-0 display-6 text-uppercase">
              <span className="text-primary">Nik</span><span className="text-blue">kei</span>
            </h1>
          </div>
        </Link>
        <button type="button" className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-between px-0 px-lg-3" id="navbarCollapse">
          <div className="navbar-nav mr-auto py-0">
            <Link href="/" className={`nav-item nav-link ${pathname === '/' ? 'active' : ''}`}>Home</Link>
            
            {/* Categories Dropdown */}
            <div className="nav-item dropdown">
              <button 
                className={`nav-link dropdown-toggle btn btn-link ${pathname.startsWith('/category') ? 'active' : ''}`}
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                style={{ cursor: 'pointer', border: 'none', background: 'none' }}
              >
                Categories
              </button>
              <div className={`dropdown-menu rounded-0 m-0 ${isDropdownOpen ? 'show' : ''}`}>
                {categories.map((cat) => (
                  <button 
                    key={cat.id} 
                    onClick={() => handleCategoryClick(cat.slug)}
                    className="dropdown-item"
                    style={{ cursor: 'pointer' }}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <Link href="/contact" className={`nav-item nav-link ${pathname === '/contact' ? 'active' : ''}`}>Contact</Link>
            <Link href="/about" className={`nav-item nav-link ${pathname === '/about' ? 'active' : ''}`}>About Us</Link>
          </div>
          <form onSubmit={handleSearch} className="input-group ml-auto" style={{ width: '100%', maxWidth: '300px' }}>
            <input type="text" className="form-control" placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            <div className="input-group-append">
              <button type="submit" className="input-group-text text-secondary"><i className="fa fa-search"></i></button>
            </div>
          </form>
        </div>
      </nav>
    </div>
  );
}
