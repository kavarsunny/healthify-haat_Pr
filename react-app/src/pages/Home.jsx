import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import mainImg from '../assets/main.png';
import { ArrowRight, Leaf, ShoppingBag } from 'lucide-react';
import About from './About';
import Contact from './Contact';
import { useLanguage } from '../context/LanguageContext';
import './Home.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const FALLBACK_PRODUCTS = [
  {
    productId: 'sharbati-wheat',
    name: 'Organic Desi Wheat Flour (Atta)',
    category: 'grains',
    price: { mrp: 120, selling: 95, unit: 'kg' },
    isOrganic: true,
    images: ['/image/sharbati-wheat.jpg']
  },
  {
    productId: 'groundnut-oil',
    name: 'Cold-Pressed Groundnut Oil',
    category: 'oils',
    price: { mrp: 280, selling: 240, unit: 'litre' },
    isOrganic: true,
    images: ['/image/groundnut-oil.jpg']
  },
  {
    productId: 'desi-ghee',
    name: 'A2 Gir Cow Ghee',
    category: 'dairy',
    price: { mrp: 850, selling: 750, unit: 'kg' },
    isOrganic: true,
    images: ['/image/desi-ghee.jpg']
  },
  {
    productId: 'turmeric-haldi',
    name: 'Turmeric Powder (Haldi)',
    category: 'spices',
    price: { mrp: 180, selling: 145, unit: 'kg' },
    isOrganic: true,
    images: ['/image/turmeric-haldi.jpg']
  }
];

const Home = ({ onOpenConnect }) => {
  const { t } = useLanguage();
  const [previewProducts, setPreviewProducts] = useState(FALLBACK_PRODUCTS);
  const [hasLiveProducts, setHasLiveProducts] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`${API}/products?limit=8`)
      .then(res => res.json())
      .then(data => {
        if (!active || !data?.success || !Array.isArray(data.data)) return;
        const filtered = data.data
          .filter(p => p.category !== 'fruits' && p.category !== 'vegetables')
          .slice(0, 4);
        if (filtered.length > 0) {
          setPreviewProducts(filtered);
          setHasLiveProducts(true);
        }
      })
      .catch(() => {
        // Keep fallback preview cards if backend is sleeping or offline
      });
    return () => { active = false; };
  }, []);

  return (
    <div id="home" className="home-container">
      {/* 1. Hero Section */}
      <section className="hero-section container">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="text-primary">{t('heroTitle1')}</span>
            <span className="text-accent">{t('heroTitle2')}</span>
          </h1>
          <p className="hero-text">
            {t('heroText')}
          </p>
          <div className="hero-actions mt-4 flex gap-2 flex-wrap">
            <button onClick={() => onOpenConnect('Buyer')} className="btn btn-primary hero-btn">
              {t('registerBuyer')} <ArrowRight size={18} />
            </button>
            <button onClick={() => onOpenConnect('Seller/Farmer')} className="btn hero-btn" style={{ background: 'white', color: 'var(--color-primary)', border: '2px solid var(--color-primary)' }}>
              {t('registerSeller')}
            </button>
          </div>
        </div>

        <div className="hero-images">
          <div className="home-master-image">
            <img src={mainImg} alt="Healthify Haat Home" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section container">
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-content">
              <h3>{t('feat1Title')}</h3>
              <p>{t('feat1Desc')}</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-content">
              <h3 className="text-accent">{t('feat2Title')}</h3>
              <p>{t('feat2Desc')}</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-content">
              <h3>{t('feat3Title')}</h3>
              <p>{t('feat3Desc')}</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-content">
              <h3 className="text-accent">{t('feat4Title')}</h3>
              <p>{t('feat4Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop Preview Section */}
      <section id="shop-preview" className="home-shop-section container">
        <div className="home-shop-header">
          <div>
            <h2 className="h2 text-primary">
              {t('homeShopTitle1')}<span className="text-accent">{t('homeShopTitle2')}</span>
            </h2>
            <p className="text-muted mt-1">
              {t('homeShopDesc')}
            </p>
          </div>
          <Link to="/shop" className="btn btn-primary home-shop-btn">
            <ShoppingBag size={18} /> {t('shopNow')} <ArrowRight size={18} />
          </Link>
        </div>

        <div className="home-shop-grid">
          {previewProducts.map(product => {
            const targetUrl = hasLiveProducts
              ? `/shop/product/${product.productId}`
              : '/shop';
            const imgSrc = product.images?.[0] || '/image/sharbati-wheat.jpg';
            return (
              <Link to={targetUrl} key={product.productId} className="home-shop-card">
                <div className="home-shop-img-wrap">
                  <img
                    src={imgSrc}
                    alt={product.name}
                    onError={(e) => { e.currentTarget.src = '/image/sharbati-wheat.jpg'; }}
                  />
                  {product.isOrganic && (
                    <span className="home-shop-badge">
                      <Leaf size={12} /> {t('organicBadge')}
                    </span>
                  )}
                </div>
                <div className="home-shop-card-body">
                  <span className="home-shop-category">{product.category}</span>
                  <h3 className="home-shop-title">{product.name}</h3>
                  <div className="home-shop-price-row">
                    <span className="home-shop-price">
                      ₹{product.price?.selling}
                      <small>/{product.price?.unit || 'kg'}</small>
                    </span>
                    {product.price?.mrp > product.price?.selling && (
                      <span className="home-shop-mrp">₹{product.price.mrp}</span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="home-shop-footer">
          <Link to="/shop" className="btn btn-primary home-shop-btn-lg">
            {t('shopNowExplore')} <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* 3. Merged About Us (About + Our Mission + Our Approach) */}
      <About />

      {/* 4. Merged Contact (Connect With Us + Contact) */}
      <Contact />
    </div>
  );
};

export default Home;
