import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Camera, Send, Leaf } from 'lucide-react';
import { GUJARAT_CITIES, buildConnectWhatsAppUrl } from '../utils/connect';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    type: 'Buyer',
    inquiry: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    window.open(buildConnectWhatsAppUrl(formData), '_blank');
    setFormData({
      name: '',
      phone: '',
      email: '',
      city: '',
      type: 'Buyer',
      inquiry: ''
    });
  };

  return (
    <div id="contact" className="contact-container">
      {/* Hero Section */}
      <section className="contact-hero container">
        <div className="contact-hero-content">
          <div className="contact-subtitle">
            <Leaf size={20} className="text-primary" />
          </div>
          <h1 className="h1 text-primary">
            Contact &amp; <span className="text-accent">Connect</span>
          </h1>
          <h2 className="h3 mt-2 text-primary">We'd Love to Hear From You!</h2>
          <p className="mt-4 text-muted">
            Have a question, want to register as a buyer, seller, or farmer, or just want to say hello? Reach out or send us a message directly below.
          </p>

          <div className="contact-hero-card bg-green-light mt-4">
            <div className="c-icon-wrap bg-primary">
              <Leaf size={24} color="white" />
            </div>
            <p className="font-bold text-dark">Together, let's build a healthier and stronger community.</p>
          </div>
        </div>

        <div className="contact-hero-image">
          <img src="/image/image-copy-9.png" alt="Farmers smiling" />
          <div className="fade-overlay-right"></div>
        </div>
      </section>

      {/* Main Content */}
      <section className="contact-content container">
        <div className="contact-left">
          {/* Connect With Us Form Card (merged) */}
          <div className="contact-card">
            <h3 className="h3 mb-2 flex items-center gap-2">
              Connect With Us <Leaf size={20} className="text-primary" />
            </h3>
            <p className="text-sm text-muted mb-4">
              Fill out the form below to connect as a Buyer or Seller/Farmer via WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="contact-connect-form">
              <div className="contact-form-row">
                <div className="contact-form-group">
                  <label htmlFor="contact-name">Full Name *</label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                  />
                </div>

                <div className="contact-form-group">
                  <label htmlFor="contact-phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="contact-phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
              </div>

              <div className="contact-form-row">
                <div className="contact-form-group">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                  />
                </div>

                <div className="contact-form-group">
                  <label htmlFor="contact-city">City (Gujarat) *</label>
                  <select
                    id="contact-city"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                  >
                    <option value="" disabled>Select your city</option>
                    {GUJARAT_CITIES.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="contact-form-group">
                <label htmlFor="contact-type">I am a *</label>
                <select
                  id="contact-type"
                  name="type"
                  required
                  value={formData.type}
                  onChange={handleChange}
                >
                  <option value="Buyer">Buyer</option>
                  <option value="Seller/Farmer">Seller / Farmer</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="contact-form-group">
                <label htmlFor="contact-inquiry">Your Inquiry *</label>
                <textarea
                  id="contact-inquiry"
                  name="inquiry"
                  required
                  rows="3"
                  value={formData.inquiry}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                />
              </div>

              <button type="submit" className="btn btn-primary w-full mt-2">
                Submit via WhatsApp <Send size={18} />
              </button>
            </form>
          </div>

          {/* Get in Touch Card */}
          <div className="contact-card mt-4">
            <h3 className="h3 mb-4 flex items-center gap-2">Get in Touch <Leaf size={20} className="text-primary" /></h3>

            <div className="contact-info-list">
              <div className="contact-info-item bg-green-light">
                <div className="c-info-icon bg-primary"><Phone size={24} color="white" /></div>
                <div>
                  <h4 className="font-bold text-dark">Phone</h4>
                  <p className="text-sm text-muted" style={{ marginBottom: '0.2rem' }}>+91 90355 15102</p>
                  <p className="text-sm text-muted">+91 90160 11150</p>
                </div>
              </div>

              <div className="contact-info-item bg-orange-light">
                <div className="c-info-icon bg-accent"><Mail size={24} color="white" /></div>
                <div>
                  <h4 className="font-bold text-dark">Email</h4>
                  <p className="text-sm text-muted">healthifyhaat@gmail.com</p>
                </div>
              </div>

              <div className="contact-info-item bg-green-light">
                <div className="c-info-icon bg-primary"><MapPin size={24} color="white" /></div>
                <div>
                  <h4 className="font-bold text-dark">Address</h4>
                  <p className="text-sm text-muted">Gandhinagar, Gujarat, India</p>
                  <p className="text-sm text-muted">382421</p>
                </div>
              </div>

              <div className="contact-info-item bg-orange-light">
                <div className="c-info-icon bg-accent"><MessageCircle size={24} color="white" /></div>
                <div>
                  <h4 className="font-bold text-dark">WhatsApp</h4>
                  <p className="text-sm text-muted">+91 90160 11150</p>
                  <p className="text-xs text-muted">(Chat with us on WhatsApp)</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-right">
          {/* Community Card */}
          <div className="contact-card">
            <h3 className="h3 mb-2 flex items-center gap-2">Join Our Community <Leaf size={20} className="text-primary" /></h3>
            <p className="text-sm text-muted mb-4">Stay connected with us for the latest updates, health tips, awareness campaigns and more.</p>

            <div className="community-links">
              <a href="https://www.instagram.com/healthify_haat" target="_blank" rel="noopener noreferrer" className="community-link-item bg-orange-light" style={{ textDecoration: 'none' }}>
                <div className="c-info-icon bg-accent"><Camera size={24} color="white" /></div>
                <div className="flex-1">
                  <h4 className="font-bold text-dark text-sm">Follow Us on Instagram</h4>
                  <p className="text-xs text-muted">Daily health tips, farmer &amp; seller stories, and updates.</p>
                </div>
                <div className="arrow-btn"><Send size={16} className="text-accent" /></div>
              </a>

              <a href="https://chat.whatsapp.com/JxIsmiEVuDuFKXYO2Dl01h" target="_blank" rel="noopener noreferrer" className="community-link-item bg-green-light mt-2" style={{ textDecoration: 'none' }}>
                <div className="c-info-icon bg-primary"><MessageCircle size={24} color="white" /></div>
                <div className="flex-1">
                  <h4 className="font-bold text-dark text-sm">Join Our WhatsApp Community</h4>
                  <p className="text-xs text-muted">Ask questions, get expert answers and stay informed.</p>
                </div>
                <div className="arrow-btn"><Send size={16} className="text-primary" /></div>
              </a>
            </div>
          </div>

          {/* Map Card */}
          <div className="contact-card mt-4">
            <h3 className="h3 mb-4 flex items-center gap-2">Find Us Here <Leaf size={20} className="text-primary" /></h3>
            <div className="map-placeholder" style={{ height: '250px' }}>
              <iframe
                src="https://maps.google.com/maps?q=Gandhinagar,Gujarat,India&t=&z=12&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Healthify Haat Location"
              ></iframe>
            </div>
            <div className="map-footer bg-green-light mt-4">
              <div className="mt-1 flex-shrink-0">
                <MapPin size={24} className="text-primary" />
              </div>
              <p className="text-sm text-muted leading-relaxed">We are based in Gandhinagar, Gujarat and working towards a healthier Gujarat.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
