import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ArrowRight } from 'lucide-react';
import './PromoPopup.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const PromoPopup = () => {
  const navigate = useNavigate();
  const [promo, setPromo] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    let active = true;
    let timer;

    fetch(`${API}/media?section=promo`)
      .then(res => res.json())
      .then(data => {
        if (!active || !data?.success || !Array.isArray(data.data) || data.data.length === 0) return;
        const latestPromo = data.data[data.data.length - 1];
        if (!latestPromo?.imageUrl) return;

        const dismissKey = `hh_promo_dismissed_${latestPromo._id}`;
        if (sessionStorage.getItem(dismissKey)) return;

        setPromo(latestPromo);
        timer = setTimeout(() => {
          if (active) setIsOpen(true);
        }, 1200);
      })
      .catch(() => {});

    return () => {
      active = false;
      if (timer) clearTimeout(timer);
    };
  }, []);

  const closePopup = () => {
    if (promo?._id) {
      sessionStorage.setItem(`hh_promo_dismissed_${promo._id}`, '1');
    }
    setIsOpen(false);
  };

  const handleAction = () => {
    if (!promo?.linkUrl) return;
    const url = promo.linkUrl.trim();
    closePopup();
    if (/^https?:\/\//i.test(url)) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      navigate(url.startsWith('/') ? url : `/${url}`);
    }
  };

  if (!isOpen || !promo) return null;

  return (
    <div className="promo-overlay" onClick={closePopup}>
      <div className="promo-modal" onClick={e => e.stopPropagation()}>
        <button type="button" className="promo-close-btn" onClick={closePopup} aria-label="Close promo">
          <X size={22} />
        </button>

        <div
          className={`promo-image-container${promo.linkUrl ? ' clickable' : ''}`}
          onClick={promo.linkUrl ? handleAction : undefined}
        >
          <img src={promo.imageUrl} alt={promo.title || 'Special Offer'} className="promo-image" />
        </div>

        {(promo.title || promo.linkUrl) && (
          <div className="promo-content">
            {promo.title && <h2 className="h2 text-primary mb-2">{promo.title}</h2>}
            {promo.linkUrl && (
              <div className="promo-actions">
                <button type="button" onClick={handleAction} className="btn btn-primary promo-cta-btn">
                  Explore Offer <ArrowRight size={18} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PromoPopup;
