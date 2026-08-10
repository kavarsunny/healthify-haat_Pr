import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import './PromoPopup.css';
import rakhiImg from '../assets/rakhi.jpeg';

const PromoPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Small delay to allow the page to load before showing popup
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="promo-overlay">
      <div className="promo-modal">
        <button className="promo-close-btn" onClick={closePopup}>
          <X size={24} />
        </button>
        
        <div className="promo-image-container">
          <img src={rakhiImg} alt="Gaumay Eco-Friendly Rakhi" className="promo-image" />
        </div>
        
        <div className="promo-content">
          <h2 className="h2 text-primary mb-2">Celebrate Rakshabandhan With Gaumay Eco-Friendly Rakhi</h2>
          <p className="text-muted mb-4">
            Embrace the purity of nature this Raksha Bandhan. Our handicraft Gaumay Eco-Friendly Rakhadis are made with love and biodegradable materials.
          </p>
          
          <div className="promo-actions">
            <a 
              href="https://wa.me/919016011150?text=I%20am%20interested%20in%20buying%20Organic%20Rakhdi!" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-whatsapp"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
              Buy on WhatsApp
            </a>
            
            <a 
              href="https://www.instagram.com/healthify_haat" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-instagram"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
              DM on Instagram
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromoPopup;
