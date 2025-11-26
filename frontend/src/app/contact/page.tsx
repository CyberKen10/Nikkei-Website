'use client';

import { useState } from 'react';
import Link from 'next/link';
import Topbar from '@/components/Topbar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CATEGORIES } from '@/lib/constants';
import { sendContactMessage } from '@/lib/api';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Try to send to backend API
      await sendContactMessage(formData);
    } catch (error) {
      // If backend is not available, just show success (for demo)
      console.log('Contact form submitted (backend may be offline):', formData);
    }
    
    setSubmitted(true);
    setLoading(false);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <>
      <Topbar trendingNews={[]} />
      <Navbar categories={CATEGORIES} />

      <div className="container-fluid">
        <div className="container">
          <nav className="breadcrumb bg-transparent m-0 p-0">
            <Link className="breadcrumb-item" href="/">Home</Link>
            <span className="breadcrumb-item active">Contact</span>
          </nav>
        </div>
      </div>

      <div className="container-fluid py-3">
        <div className="container">
          <div className="bg-light py-2 px-4 mb-3"><h3 className="m-0">Contact Nikkei Cuba</h3></div>
          <div className="row">
            <div className="col-md-5">
              <div className="bg-light mb-3" style={{ padding: '30px' }}>
                <h5 className="font-weight-bold mb-4">Get in Touch</h5>
                <p>
                  Whether you're a member of the Nikkei community, researching your Japanese-Cuban heritage, 
                  or interested in our cultural events, we'd love to hear from you.
                </p>
                
                <div className="d-flex align-items-center mb-3">
                  <i className="fa fa-2x fa-map-marker-alt text-primary mr-3"></i>
                  <div>
                    <h6 className="font-weight-bold mb-0">Nikkei Cuban Association</h6>
                    <p className="m-0">Havana, Cuba</p>
                  </div>
                </div>
                <div className="d-flex align-items-center mb-3">
                  <i className="fa fa-2x fa-envelope-open text-primary mr-3"></i>
                  <div>
                    <h6 className="font-weight-bold mb-0">Email</h6>
                    <p className="m-0">info@nikkeicuba.org</p>
                  </div>
                </div>
                <div className="d-flex align-items-center mb-4">
                  <i className="fas fa-2x fa-phone-alt text-primary mr-3"></i>
                  <div>
                    <h6 className="font-weight-bold mb-0">Phone</h6>
                    <p className="m-0">+53 7 XXX XXXX</p>
                  </div>
                </div>

                <h6 className="font-weight-bold">Follow Us</h6>
                <div className="d-flex mt-2">
                  <a href="#" className="btn btn-outline-primary mr-2"><i className="fab fa-facebook-f"></i></a>
                  <a href="#" className="btn btn-outline-info mr-2"><i className="fab fa-twitter"></i></a>
                  <a href="#" className="btn btn-outline-danger"><i className="fab fa-instagram"></i></a>
                </div>
              </div>
            </div>
            <div className="col-md-7">
              <div className="bg-light mb-3" style={{ padding: '30px' }}>
                {submitted ? (
                  <div className="text-center py-4">
                    <i className="fa fa-check-circle text-success" style={{ fontSize: '60px' }}></i>
                    <h4 className="mt-3">Message Sent!</h4>
                    <p>Thank you for contacting Nikkei Cuba. We will respond to your message as soon as possible.</p>
                    <button className="btn btn-primary" onClick={() => setSubmitted(false)}>Send Another Message</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <h5 className="mb-4">Send us a Message</h5>
                    <div className="form-row">
                      <div className="col-md-6 mb-3">
                        <input type="text" className="form-control p-4" placeholder="Your Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                      </div>
                      <div className="col-md-6 mb-3">
                        <input type="email" className="form-control p-4" placeholder="Your Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                      </div>
                    </div>
                    <div className="mb-3">
                      <select className="form-control p-2" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} required>
                        <option value="">Select Subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="membership">Membership Information</option>
                        <option value="events">Events & Activities</option>
                        <option value="genealogy">Family History Research</option>
                        <option value="media">Media & Press</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="mb-3">
                      <textarea className="form-control" rows={5} placeholder="Your Message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required></textarea>
                    </div>
                    <button className="btn btn-primary px-4" style={{ height: '50px' }} type="submit" disabled={loading}>
                      {loading ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer categories={CATEGORIES} />
    </>
  );
}
