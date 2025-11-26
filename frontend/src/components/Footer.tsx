import Link from 'next/link';
import { Category } from '@/types/news';

export default function Footer({ categories = [] }: { categories?: Category[] }) {
  return (
    <>
      <div className="container-fluid bg-light pt-5 px-sm-3 px-md-5">
        <div className="row">
          <div className="col-lg-3 col-md-6 mb-5">
            <Link href="/" className="navbar-brand">
              <div className="brand-logo mb-3">
                <img src="/images/logo.png" alt="Nikkei Logo" style={{ height: '50px' }} />
                <h1 className="mb-0 text-uppercase">
                  <span className="text-primary">Nik</span><span className="text-blue">kei</span>
                </h1>
              </div>
            </Link>
            <p>The digital platform for the Japanese-Cuban community. News, culture, history, and events from Nikkei Cuba.</p>
            <div className="d-flex justify-content-start mt-4">
              <a className="btn btn-outline-secondary text-center mr-2 px-0" style={{ width: '38px', height: '38px' }} href="#"><i className="fab fa-twitter"></i></a>
              <a className="btn btn-outline-secondary text-center mr-2 px-0" style={{ width: '38px', height: '38px' }} href="#"><i className="fab fa-facebook-f"></i></a>
              <a className="btn btn-outline-secondary text-center mr-2 px-0" style={{ width: '38px', height: '38px' }} href="#"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 mb-5">
            <h4 className="font-weight-bold mb-4">Categories</h4>
            <div className="d-flex flex-wrap m-n1">
              {categories.map((cat) => (
                <Link key={cat.id} href={`/category/${cat.slug}`} className="btn btn-sm btn-outline-secondary m-1">{cat.name}</Link>
              ))}
            </div>
          </div>
          <div className="col-lg-3 col-md-6 mb-5">
            <h4 className="font-weight-bold mb-4">Quick Links</h4>
            <div className="d-flex flex-column">
              <Link className="text-secondary mb-2" href="/contact"><i className="fa fa-angle-right text-dark mr-2"></i>Contact</Link>
              <Link className="text-secondary mb-2" href="/"><i className="fa fa-angle-right text-dark mr-2"></i>Home</Link>
              <Link className="text-secondary mb-2" href="/about"><i className="fa fa-angle-right text-dark mr-2"></i>About Us</Link>
              <Link className="text-secondary mb-2" href="#"><i className="fa fa-angle-right text-dark mr-2"></i>Privacy Policy</Link>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 mb-5">
            <h4 className="font-weight-bold mb-4">Newsletter</h4>
            <p>Subscribe to receive the latest news directly in your inbox.</p>
            <div className="input-group">
              <input type="email" className="form-control" placeholder="Your Email" />
              <div className="input-group-append">
                <button className="btn btn-primary">Subscribe</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid py-4 px-sm-3 px-md-5" style={{ background: 'linear-gradient(90deg, var(--primary), var(--secondary))' }}>
        <p className="m-0 text-center text-white">&copy; <Link className="font-weight-bold text-white" href="/">Nikkei</Link>. All Rights Reserved.</p>
      </div>
    </>
  );
}
