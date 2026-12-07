import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingCart, Search, Filter, Leaf, Star, MapPin, Eye,
  LogOut, Heart, Wheat, Sparkles, Droplets, Flame,
  ShieldCheck, Home, Grid, User, Check, ArrowRight, Plus, Package, X, Award
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useLanguage } from '../context/LanguageContext';
import BrandLoader from '../components/BrandLoader';
import './Shop.css';

// ── Categories: Simple Clean Names & Expanding Blocks (Matching Reference Image) ──
const CATEGORIES = [
  { id: 'all', labelKey: 'catAll', image: '/image/hero-v-shape.jpg' },
  { id: 'grains', labelKey: 'catGrains', image: '/image/sharbati-wheat.jpg' },
  { id: 'dairy', labelKey: 'catDairy', image: '/image/desi-ghee.jpg' },
  { id: 'spices', labelKey: 'catSpices', image: '/image/red-chilli.jpg' },
  { id: 'oils', labelKey: 'catOils', image: '/image/groundnut-oil.jpg' },
  { id: 'herbal', labelKey: 'catHerbal', image: '/image/raw-honey.jpg' }
];

const Shop = () => {
  const { user, authFetch, logout } = useAuth();
  const { cart, addToCart } = useCart();
  const { wishlist, wishlistCount, toggleWishlist, isInWishlist } = useWishlist();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [sellers, setSellers] = useState([]);
  const [activeSeller, setActiveSeller] = useState(null);
  const [categoriesList, setCategoriesList] = useState(CATEGORIES);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [expandedCat, setExpandedCat] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [stockFilter, setStockFilter] = useState('all');
  const [shopBannerUrl, setShopBannerUrl] = useState('');
  const [addingId, setAddingId] = useState(null);
  const [addedId, setAddedId] = useState(null);
  const [toast, setToast] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category !== 'all') params.set('category', category);
    if (search) params.set('search', search);
    params.set('limit', '100');

    const data = await authFetch(`/products?${params}`);
    if (data.success) {
      // Exclude fruits & vegetables completely per requirement
      const filtered = (data.data || []).filter(
        p => p.category !== 'fruits' && p.category !== 'vegetables'
      );
      setProducts(filtered);
    }
    setLoading(false);
  };

  useEffect(() => {
    authFetch('/categories').then(res => {
      if (res?.success && Array.isArray(res.data) && res.data.length > 0) {
        const keyMap = { all: 'catAll', grains: 'catGrains', dairy: 'catDairy', spices: 'catSpices', oils: 'catOils', herbal: 'catHerbal' };
        setCategoriesList(res.data.map(c => ({
          id: c.slug,
          labelKey: keyMap[c.slug],
          label: c.label,
          image: c.image || '/image/hero-v-shape.jpg'
        })));
      }
    }).catch(() => {});
    authFetch('/farmers').then(res => {
      if (res?.success && Array.isArray(res.data)) {
        setSellers(res.data);
      }
    }).catch(() => {});
    authFetch('/media?section=shop').then(res => {
      if (res?.success && Array.isArray(res.data)) {
        const hero = res.data.find(m => m.key === 'shop_hero_banner' && m.isActive);
        if (hero?.imageUrl) setShopBannerUrl(hero.imageUrl);
      }
    }).catch(() => {});
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [category]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  const handleAddToCart = async (product) => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (user.role === 'superuser') {
      showToast('Admin accounts cannot place customer orders.');
      return;
    }
    setAddingId(product.productId);
    const result = await addToCart(product.productId, 1);
    if (result.success) {
      setAddedId(product.productId);
      showToast(`${product.name} added to cart!`);
      setTimeout(() => setAddedId(null), 1800);
    } else {
      showToast(result.message || 'Failed to add item.');
    }
    setAddingId(null);
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const cartCount = cart?.count || 0;

  return (
    <div className="shop-page">
      {/* Toast Notification */}
      {toast && <div className="shop-toast">{toast}</div>}

      {/* ── Top Header / App Bar (As in Screenshot) ── */}
      <header className="shop-header-exact">
        <div className="shop-container shop-header-inner-exact">
          {/* Logo */}
          <Link to="/" className="shop-brand-logo" aria-label="HealthifyHaat Home">
            <img src="/image/logo.png" alt="HealthifyHaat Logo" className="shop-brand-logo-img" />
          </Link>

          {/* Search Bar with right-aligned search icon */}
          <form onSubmit={handleSearch} className="shop-search-exact">
            <input
              id="shop-search-input"
              type="text"
              placeholder="Search for products, farmers, sellers, or categories..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button type="submit" className="shop-search-icon-btn" aria-label="Search">
              <Search size={18} />
            </button>
          </form>

          {/* Right Header Actions */}
          <div className="shop-header-actions-exact">
            <Link to="/sellers" className="shop-seller-nav-pill">
              Know Your Seller
            </Link>
            {/* Wishlist Link (Flipkart style) */}
            <Link
              to="/wishlist"
              id="shop-wishlist-btn"
              className="shop-icon-btn"
              title="My Wishlist"
            >
              <Heart size={22} fill={wishlistCount > 0 ? '#ef4444' : 'none'} color={wishlistCount > 0 ? '#ef4444' : '#2b3b2c'} />
              {wishlistCount > 0 && <span className="shop-badge-red">{wishlistCount}</span>}
            </Link>

            {/* Cart with Red Badge */}
            <Link to="/cart" id="shop-cart-btn" className="shop-icon-btn" title="Cart">
              <ShoppingCart size={22} />
              {cartCount > 0 && <span className="shop-badge-red">{cartCount}</span>}
            </Link>

            {/* Orders Tracker Link */}
            <Link to="/orders" id="shop-orders-btn" className="shop-icon-btn" title="Track Orders">
              <Package size={22} />
            </Link>

            {/* Profile / Admin / Login */}
            {user ? (
              <div className="shop-user-menu">
                {user.role === 'superuser' ? (
                  <Link to="/admin" className="shop-admin-link-pill" title="Go to Admin Panel">
                    👑 Admin
                  </Link>
                ) : (
                  <span className="shop-user-name">Hi, {user.name?.split(' ')[0]}</span>
                )}
                <button
                  onClick={() => { logout(); navigate('/login'); }}
                  className="shop-logout-icon-btn"
                  title="Sign Out"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <Link to="/login" id="shop-login-btn" className="shop-user-icon-btn" title="Sign In">
                <User size={22} />
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Search Bar (Only shown on small screens) */}
        <div className="shop-mobile-search-wrap">
          <form onSubmit={handleSearch} className="shop-mobile-search-form">
            <input
              type="text"
              placeholder="Search for products, farmers, sellers..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button type="submit" className="shop-search-icon-btn">
              <Search size={18} />
            </button>
          </form>
        </div>
      </header>

      {/* ── Hero Banner (Exact match with V-Shape Product Range on Table) ── */}
      <section className="shop-hero-exact-section">
        <div className="shop-container">
          <div
            className="shop-hero-exact-banner"
            style={shopBannerUrl ? { backgroundImage: `url(${shopBannerUrl})` } : undefined}
          >
            <div className="shop-hero-exact-overlay">
              <div className="shop-hero-exact-text">
                <div className="shop-hero-brand-pill">
                  <img src="/image/logo.png" alt="Healthify Haat Logo" className="shop-hero-pill-logo" />
                </div>
                <h1 className="hero-exact-title">
                  Natural & Organic<br />Products
                </h1>
                <p className="hero-exact-subtitle">
                  Healthy Choices for a Better Tomorrow
                </p>
                <button
                  className="hero-exact-btn"
                  onClick={() => {
                    const el = document.getElementById('best-selling-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Instagram-style Seller Stories Strip ── */}
      {sellers.length > 0 && (
        <section className="seller-stories-section">
          <div className="shop-container">
            <div className="seller-stories-header">
              <h2 className="seller-stories-title">Meet Our Sellers &amp; Farmers</h2>
              <span className="seller-stories-hint">Tap to view story &amp; products</span>
            </div>
            <div className="seller-stories-row">
              {sellers.map(s => (
                <button
                  key={s.farmerId}
                  type="button"
                  className="seller-story-item"
                  onClick={() => setActiveSeller(s)}
                >
                  <div className="seller-story-ring">
                    <div className="seller-story-avatar">
                      {s.photo ? (
                        <img src={s.photo} alt={s.brandName || s.name} />
                      ) : (
                        <span>{(s.brandName || s.name || 'S').charAt(0)}</span>
                      )}
                    </div>
                  </div>
                  <span className="seller-story-name">{s.brandName || s.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Category Accordion Block (Matching Reference Image) ── */}
      <section className="shop-categories-accordion-section">
        <div className="shop-container">
          <div className="category-accordion-header">
            <h2 className="category-accordion-title">{t('exploreByCategory')}</h2>
          </div>

          <div className="category-accordion-row">
            {categoriesList.map(cat => {
              const isActive = expandedCat === cat.id;
              const catLabel = cat.labelKey ? t(cat.labelKey) : cat.label;
              const handleToggle = (el) => {
                if (isActive) {
                  setExpandedCat(null);
                  if (cat.id !== 'all') setCategory('all');
                } else {
                  setExpandedCat(cat.id);
                  setCategory(cat.id);
                  el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
              };
              return (
                <div
                  key={cat.id}
                  id={`cat-block-${cat.id}`}
                  className={`cat-accordion-card ${isActive ? 'is-expanded' : 'is-collapsed'}`}
                  onClick={(e) => handleToggle(e.currentTarget)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isActive}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleToggle(e.currentTarget);
                    }
                  }}
                >
                  {/* Capsule Header with Text and Plus/Close Icon */}
                  <div className="cat-card-spine">
                    <span className="cat-spine-title">{catLabel}</span>
                    <div
                      className={`cat-spine-icon-btn ${isActive ? 'active' : ''}`}
                      title={isActive ? 'Close category' : 'Open category'}
                    >
                      <Plus size={18} className="cat-plus-icon" />
                    </div>
                  </div>

                  {/* Expanded Visual Photo Panel (Matching reference image) */}
                  {isActive && (
                    <div
                      className="cat-card-expanded-panel"
                      style={{ backgroundImage: `url(${cat.image})` }}
                    >
                      <div className="cat-card-overlay">
                        <div className="cat-card-content">
                          <span className="cat-card-badge">Selected</span>
                          <h3 className="cat-card-name">{catLabel}</h3>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Best Selling Products Section ── */}
      <section id="best-selling-section" className="shop-products-exact-section">
        <div className="shop-container">
          {/* Header: Title on Left, View All on Right */}
          <div className="products-exact-header">
            <h2 className="products-exact-title">Best Selling Products</h2>
            <button
              type="button"
              className="products-exact-view-all"
              onClick={() => { setCategory('all'); setSearch(''); setSortBy('default'); setStockFilter('all'); }}
            >
              View All <span className="arrow">→</span>
            </button>
          </div>

          {/* Sort & Stock Filters Bar */}
          <div className="shop-filters-bar">
            <div className="shop-filter-group">
              <label htmlFor="shop-sort-select" className="shop-filter-label">Sort:</label>
              <select
                id="shop-sort-select"
                className="shop-filter-select"
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
              >
                <option value="default">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
              </select>
            </div>

            <div className="shop-filter-group">
              <button
                type="button"
                className={`shop-filter-pill ${stockFilter === 'all' ? 'active' : ''}`}
                onClick={() => setStockFilter('all')}
              >
                All Stock
              </button>
              <button
                type="button"
                className={`shop-filter-pill ${stockFilter === 'in-stock' ? 'active' : ''}`}
                onClick={() => setStockFilter('in-stock')}
              >
                In Stock Only
              </button>
            </div>
          </div>

          {/* Products Grid */}
          {loading ? (
            <BrandLoader label="Loading fresh organic products..." />
          ) : (() => {
            const filteredList = products
              .filter(p => stockFilter === 'all' || (p.stock?.quantity ?? 0) > 0)
              .sort((a, b) => {
                if (sortBy === 'price-asc') return (a.price?.selling || 0) - (b.price?.selling || 0);
                if (sortBy === 'price-desc') return (b.price?.selling || 0) - (a.price?.selling || 0);
                if (sortBy === 'name-asc') return (a.name || '').localeCompare(b.name || '');
                if (sortBy === 'name-desc') return (b.name || '').localeCompare(a.name || '');
                return 0;
              });

            if (filteredList.length === 0) {
              return (
                <div className="shop-exact-empty">
                  <Wheat size={48} color="#0f592f" />
                  <h3>No products found</h3>
                  <p>Try switching categories, filters, or view our full harvest range.</p>
                  <button
                    onClick={() => { setCategory('all'); setSearch(''); setSortBy('default'); setStockFilter('all'); }}
                    className="hero-exact-btn"
                  >
                    Show All Products
                  </button>
                </div>
              );
            }

            return (
              <div className="products-exact-grid">
                {filteredList.map(product => (
                  <ExactProductCard
                    key={product.productId}
                    product={product}
                    onAddToCart={handleAddToCart}
                    isAdding={addingId === product.productId}
                    isAdded={addedId === product.productId}
                    isWishlisted={isInWishlist(product.productId)}
                    onToggleWishlist={() => toggleWishlist(product)}
                  />
                ))}
              </div>
            );
          })()}
        </div>
      </section>

      {/* ── Instagram-style Seller Profile Modal ── */}
      {activeSeller && (
        <div className="seller-modal-overlay" onClick={() => setActiveSeller(null)}>
          <div className="seller-modal-card" onClick={e => e.stopPropagation()}>
            <button
              type="button"
              className="seller-modal-close"
              onClick={() => setActiveSeller(null)}
              aria-label="Close seller profile"
            >
              <X size={20} />
            </button>

            <div className="seller-modal-header">
              <div className="seller-story-ring seller-modal-ring">
                <div className="seller-story-avatar seller-modal-avatar">
                  {activeSeller.photo ? (
                    <img src={activeSeller.photo} alt={activeSeller.name} />
                  ) : (
                    <span>{(activeSeller.brandName || activeSeller.name || 'S').charAt(0)}</span>
                  )}
                </div>
              </div>
              <div className="seller-modal-title-block">
                <h2 className="seller-modal-brand">{activeSeller.brandName || activeSeller.name}</h2>
                {activeSeller.brandName && (
                  <p className="seller-modal-owner">Owner: <strong>{activeSeller.name}</strong></p>
                )}
                <div className="seller-modal-badges">
                  <span className="seller-id-pill">{activeSeller.farmerId}</span>
                  {activeSeller.farmingType && (
                    <span className="seller-type-pill">{activeSeller.farmingType}</span>
                  )}
                  {activeSeller.chemicalFreeYear && (
                    <span className="seller-year-pill">Chemical-Free Since {activeSeller.chemicalFreeYear}</span>
                  )}
                </div>
              </div>
            </div>

            {activeSeller.awards && (
              <div className="seller-modal-award">
                <Award size={16} /> <span>{activeSeller.awards}</span>
              </div>
            )}

            {(activeSeller.fullAddress || activeSeller.village || activeSeller.district) && (
              <div className="seller-modal-info-row">
                <MapPin size={15} />
                <span>
                  {activeSeller.fullAddress || [activeSeller.village, activeSeller.district, activeSeller.state].filter(Boolean).join(', ')}
                </span>
              </div>
            )}

            {activeSeller.productsList && (
              <div className="seller-modal-products-list">
                <strong>Products:</strong> {activeSeller.productsList}
              </div>
            )}

            {activeSeller.bio && (
              <div className="seller-modal-bio">
                <h4>Story</h4>
                <p>{activeSeller.bio}</p>
              </div>
            )}

            {activeSeller.productPhotos?.filter(Boolean).length > 0 && (
              <div className="seller-modal-gallery">
                <h4>Product Photos</h4>
                <div className="seller-modal-photos-grid">
                  {activeSeller.productPhotos.filter(Boolean).map((photoUrl, idx) => (
                    <img key={idx} src={photoUrl} alt={`${activeSeller.name} product ${idx + 1}`} />
                  ))}
                </div>
              </div>
            )}

            {products.filter(p => p.farmer?.farmerId === activeSeller.farmerId).length > 0 && (
              <div className="seller-modal-shop-items">
                <h4>Available in Shop</h4>
                <div className="seller-modal-mini-list">
                  {products
                    .filter(p => p.farmer?.farmerId === activeSeller.farmerId)
                    .map(p => (
                      <Link
                        key={p.productId}
                        to={`/shop/product/${p.productId}`}
                        className="seller-mini-product"
                        onClick={() => setActiveSeller(null)}
                      >
                        <img
                          src={p.images?.[0] || '/image/sharbati-wheat.jpg'}
                          alt={p.name}
                          onError={(e) => { e.currentTarget.src = '/image/sharbati-wheat.jpg'; }}
                        />
                        <div>
                          <div className="seller-mini-name">{p.name}</div>
                          <div className="seller-mini-price">₹{p.price?.selling}/{p.price?.unit}</div>
                        </div>
                      </Link>
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Mobile 1st Bottom Navigation Bar (Matching Phone Mockup) ── */}
      <nav className="shop-mobile-dock">
        <Link to="/" className="mobile-dock-btn">
          <Home size={20} />
          <span>Home</span>
        </Link>
        <Link to="/shop" className="mobile-dock-btn active">
          <Grid size={20} />
          <span>Shop</span>
        </Link>
        <Link to="/wishlist" className="mobile-dock-btn">
          <div className="dock-cart-wrap">
            <Heart size={20} fill={wishlistCount > 0 ? '#ef4444' : 'none'} color={wishlistCount > 0 ? '#ef4444' : 'currentColor'} />
            {wishlistCount > 0 && <span className="dock-badge">{wishlistCount}</span>}
          </div>
          <span>Wishlist</span>
        </Link>
        <Link to="/cart" className="mobile-dock-btn">
          <div className="dock-cart-wrap">
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="dock-badge">{cartCount}</span>}
          </div>
          <span>Cart</span>
        </Link>
        <Link to="/orders" className="mobile-dock-btn">
          <Package size={20} />
          <span>Orders</span>
        </Link>
        {user?.role === 'superuser' ? (
          <Link to="/admin" className="mobile-dock-btn">
            <ShieldCheck size={20} />
            <span>Admin</span>
          </Link>
        ) : (
          <Link to={user ? "/shop" : "/login"} className="mobile-dock-btn">
            <User size={20} />
            <span>{user ? 'Account' : 'Login'}</span>
          </Link>
        )}
      </nav>
    </div>
  );
};

// ── Single Product Card Component (Matching Exact Reference Screenshot) ──
const ExactProductCard = ({
  product,
  onAddToCart,
  isAdding,
  isAdded,
  isWishlisted,
  onToggleWishlist
}) => {
  return (
    <div className="exact-product-card" id={`product-card-${product.productId}`}>
      {/* Top Wishlist Heart Icon */}
      <button
        type="button"
        className={`exact-card-heart ${isWishlisted ? 'liked' : ''}`}
        onClick={(e) => { e.preventDefault(); onToggleWishlist(product.productId); }}
        title={isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
        aria-label="Wishlist"
      >
        <Heart size={16} fill={isWishlisted ? '#ef4444' : 'none'} color={isWishlisted ? '#ef4444' : '#9ca3af'} />
      </button>

      {/* Product Image */}
      <Link to={`/shop/product/${product.productId}`} className="exact-card-img-wrap">
        {product.images?.[0] ? (
          <img src={product.images[0]} alt={product.name} className="exact-card-img" />
        ) : (
          <div className="exact-card-img-placeholder">
            <Wheat size={44} color="#859b81" />
          </div>
        )}
      </Link>

      {/* Product Information */}
      <div className="exact-card-details">
        <Link to={`/shop/product/${product.productId}`} className="exact-card-title-link">
          <h3 className="exact-card-name">{product.name}</h3>
        </Link>

        {/* Price in Bold Green */}
        <div className="exact-card-price">
          ₹{product.price.selling}<span className="price-unit">/{product.price.unit || 'kg'}</span>
        </div>

        {/* Full Width Green Button */}
        <button
          id={`add-btn-${product.productId}`}
          className={`exact-card-add-btn ${isAdded ? 'added' : ''}`}
          onClick={() => onAddToCart(product)}
          disabled={isAdding || product.stock?.quantity === 0}
        >
          {isAdding ? (
            'Adding...'
          ) : isAdded ? (
            <><Check size={16} /> Added</>
          ) : product.stock?.quantity === 0 ? (
            'Out of Stock'
          ) : (
            'Add to Cart'
          )}
        </button>
      </div>
    </div>
  );
};

export default Shop;
