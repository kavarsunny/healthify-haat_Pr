import React from 'react';
import { Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import './Footer.css';

const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className="footer-container premium-footer">
      <div className="container footer-grid">
        
        {/* Brand & Phone Section */}
        <div className="footer-brand-section">
          <h2 className="footer-brand-name">
            Healthify <span className="text-accent">Haat</span>
          </h2>
          <p className="footer-tagline" style={{ fontSize: '1.2rem', marginTop: '0.2rem', fontStyle: 'italic', color: '#d1e5d4' }}>
            सर्वे सन्तु निरामयाः ।
          </p>
          
          <div className="footer-contact-info mt-4">
            <a href="tel:9016011150" className="contact-link">
              <div className="contact-icon-wrapper">
                <Phone size={20} />
              </div>
              <span className="contact-text">9016011150</span>
            </a>
            <a href="tel:9035515102" className="contact-link">
              <div className="contact-icon-wrapper">
                <Phone size={20} />
              </div>
              <span className="contact-text">9035515102</span>
            </a>
          </div>
        </div>

        {/* Social & Email Section */}
        <div className="footer-social-section">
          <h3 className="footer-heading">{t('footerConnect')}</h3>
          
          <a href="mailto:healthifyhaat@gmail.com" className="social-link">
            <div className="social-icon-wrapper">
              <Mail size={20} />
            </div>
            <span className="social-text">healthifyhaat@gmail.com</span>
          </a>
          
          <a href="https://www.instagram.com/healthify_haat" target="_blank" rel="noreferrer" className="social-link">
            <div className="social-icon-wrapper">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </div>
            <span className="social-text">@healthify_haat</span>
          </a>
        </div>

        {/* QR Code CTA Section */}
        <div className="footer-qr-section">
          <div className="qr-card glass-panel">
            <div className="qr-card-content">
              <h3 className="qr-title">{t('footerCommunity')}</h3>
              <p className="qr-subtitle">{t('footerScan')}</p>
            </div>
            <div className="qr-image-wrapper">
              <a href="https://chat.whatsapp.com/JxIsmiEVuDuFKXYO2Dl01h" target="_blank" rel="noopener noreferrer">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=https%3A%2F%2Fchat.whatsapp.com%2FJxIsmiEVuDuFKXYO2Dl01h" alt="Join WhatsApp Community" className="qr-code-img" />
              </a>
              <div className="qr-scan-line"></div>
            </div>
          </div>
        </div>
        
      </div>
      
      <div className="footer-copyright">
        <div className="container flex justify-between items-center copyright-inner">
          <p>&copy; {new Date().getFullYear()} Healthify Haat. All rights reserved.</p>
          <div className="copyright-links">
            <Link to="/privacy">{t('privacyPolicy')}</Link>
            <Link to="/terms">{t('termsOfService')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
