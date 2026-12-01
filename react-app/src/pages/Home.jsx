import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import mainImg from '../assets/main.png';
import { ArrowRight, Leaf, ShoppingBag } from 'lucide-react';
import About from './About';
import Contact from './Contact';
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
            <span className="text-primary">A New Beginning to </span>
            <span className="text-accent">Healthy Living</span>
          </h1>
          <p className="hero-text">
            Building a healthier tomorrow by promoting wellness, nourishing communities and inspiring a better way of living.
          </p>
          <div className="hero-actions mt-4 flex gap-2 flex-wrap">
            <button onClick={() => onOpenConnect('Buyer')} className="btn btn-primary hero-btn">
              Register as Buyer <ArrowRight size={18} />
            </button>
            <button onClick={() => onOpenConnect('Seller/Farmer')} className="btn hero-btn" style={{ background: 'white', color: 'var(--color-primary)', border: '2px solid var(--color-primary)' }}>
              Register as Seller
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
              <h3>Nourishing Lives</h3>
              <p>Promoting natural and balanced living for long-term well-being.</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-content">
              <h3 className="text-accent">Strengthening Communities</h3>
              <p>Empowering communities through awareness, support and togetherness.</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-content">
              <h3>Inspiring Wellness</h3>
              <p>Encouraging healthy habits for a fitter, happier and healthier life.</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-content">
              <h3 className="text-accent">Creating Impact</h3>
              <p>Working towards a sustainable and healthier future for all.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop Preview Section */}
      <section id="shop-preview" className="home-shop-section container">
        <div className="home-shop-header">
          <div>
            <span className="home-shop-eyebrow">
              <Leaf size={16} /> FARM FRESH &amp; CHEMICAL-FREE
            </span>
            <h2 className="h2 text-primary mt-1">
              Our Organic <span className="text-accent">Haat</span>
            </h2>
            <p className="text-muted mt-1">
              Pure grains, cold-pressed oils, A2 bilona ghee, and spices sourced directly from trusted farmers.
            </p>
          </div>
          <Link to="/shop" className="btn btn-primary home-shop-btn">
            <ShoppingBag size={18} /> Shop Now <ArrowRight size={18} />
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
                      <Leaf size={12} /> Organic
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
            Shop Now — Explore All Products <ArrowRight size={18} />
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
