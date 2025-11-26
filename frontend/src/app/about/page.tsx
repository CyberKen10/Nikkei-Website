'use client';

import Link from 'next/link';
import Topbar from '@/components/Topbar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CATEGORIES } from '@/lib/constants';

export default function AboutPage() {
  return (
    <>
      <Topbar trendingNews={[]} />
      <Navbar categories={CATEGORIES} />

      <div className="container-fluid">
        <div className="container">
          <nav className="breadcrumb bg-transparent m-0 p-0">
            <Link className="breadcrumb-item" href="/">Home</Link>
            <span className="breadcrumb-item active">About Us</span>
          </nav>
        </div>
      </div>

      <div className="container-fluid py-3">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="bg-light p-4 mb-4">
                <h2 className="mb-4">About Nikkei Cuba</h2>
                
                <p className="lead">
                  Nikkei Cuba is the digital platform dedicated to preserving and promoting the rich cultural heritage 
                  of the Japanese-Cuban community, known as the Nikkei.
                </p>

                <h4 className="mt-4">Our History</h4>
                <p>
                  The first Japanese immigrants arrived in Cuba in 1898, seeking new opportunities in the Caribbean island. 
                  Over the following decades, they established communities across Cuba, particularly in Havana and the 
                  Isle of Youth (formerly Isle of Pines), where they contributed significantly to agriculture and commerce.
                </p>
                <p>
                  Today, the Nikkei Cuban community numbers several thousand descendants who proudly maintain their 
                  Japanese heritage while embracing their Cuban identity. This unique blend of cultures has created 
                  a vibrant community with its own traditions, cuisine, and celebrations.
                </p>

                <h4 className="mt-4">Our Mission</h4>
                <ul>
                  <li>Preserve and document the history of Japanese immigration to Cuba</li>
                  <li>Promote Japanese-Cuban cultural traditions and events</li>
                  <li>Connect Nikkei community members across Cuba and the world</li>
                  <li>Share news and stories that celebrate our unique heritage</li>
                  <li>Educate future generations about their ancestral roots</li>
                </ul>

                <h4 className="mt-4">The Nikkei Association</h4>
                <p>
                  The Nikkei Cuban Association (Asociación Nikkei de Cuba) was founded to unite descendants of Japanese 
                  immigrants and preserve their cultural legacy. The association organizes cultural events, language 
                  classes, and community gatherings throughout the year.
                </p>

                <h4 className="mt-4">Cultural Activities</h4>
                <div className="row mt-3">
                  <div className="col-md-6">
                    <ul>
                      <li>Obon Festival (Festival of the Dead)</li>
                      <li>Cherry Blossom celebrations</li>
                      <li>Japanese New Year (Oshogatsu)</li>
                      <li>Tanabata Star Festival</li>
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <ul>
                      <li>Tea ceremony workshops</li>
                      <li>Ikebana (flower arrangement)</li>
                      <li>Martial arts (Judo, Karate, Kendo)</li>
                      <li>Japanese language classes</li>
                    </ul>
                  </div>
                </div>

                <Link href="/contact" className="btn btn-primary mt-3">Get in Touch</Link>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="bg-light p-4 mb-4">
                <h4>Quick Facts</h4>
                <ul className="list-unstyled">
                  <li className="mb-2"><strong>First Arrival:</strong> 1898</li>
                  <li className="mb-2"><strong>Main Settlements:</strong> Havana, Isle of Youth</li>
                  <li className="mb-2"><strong>Community Size:</strong> ~1,200 descendants</li>
                  <li className="mb-2"><strong>Association Founded:</strong> 1995</li>
                </ul>
              </div>

              <div className="bg-light p-4 mb-4">
                <h4>Our Values</h4>
                <ul className="list-unstyled">
                  <li className="mb-2">🎌 Cultural Preservation</li>
                  <li className="mb-2">🤝 Community Unity</li>
                  <li className="mb-2">📚 Education & Learning</li>
                  <li className="mb-2">🌸 Respect for Traditions</li>
                  <li className="mb-2">🌍 Global Connection</li>
                </ul>
              </div>

              <div className="bg-light p-4">
                <h4>Follow Us</h4>
                <div className="d-flex">
                  <a href="#" className="btn btn-outline-primary mr-2"><i className="fab fa-facebook-f"></i></a>
                  <a href="#" className="btn btn-outline-info mr-2"><i className="fab fa-twitter"></i></a>
                  <a href="#" className="btn btn-outline-danger mr-2"><i className="fab fa-instagram"></i></a>
                  <a href="#" className="btn btn-outline-dark"><i className="fab fa-youtube"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer categories={CATEGORIES} />
    </>
  );
}
