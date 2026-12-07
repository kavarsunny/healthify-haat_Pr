import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, ShoppingCart, MapPin, Leaf, Award, Package, Info,
  Home, Grid, User, Check, Heart, ShieldCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import BrandLoader from '../components/BrandLoader';
import './ProductDetail.css';

const ProductDetail = () => {
  const { productId } = useParams();
  const { authFetch, user, logout } = useAuth();
  const { cart, addToCart } = useCart();
  const { isInWishlist, toggleWishlist, wishlistCount } = useWishlist();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [toast, setToast] = useState('');

  const isWishlisted = isInWishlist(productId);

  useEffect(() => {
    setActiveImgIdx(0);
    const fetch = async () => {
      const data = await authFetch(`/products/${productId}`);
      if (data.success) setProduct(data.data);
      setLoading(false);
    };
    fetch();
  }, [productId]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleAdd = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (user.role === 'superuser') {
      showToast('Admin accounts cannot place customer orders.');
      return;
    }
    setAdding(true);
    const res = await addToCart(product.productId, qty);
    if (res.success) {
      setAdded(true);
      showToast(`${product.name} added to cart!`);
      setTimeout(() => setAdded(false), 2000);
    } else {
      showToast(res.message || 'Failed to add item.');
    }
    setAdding(false);
  };

  const cartCount = cart?.count || 0;

  if (loading) {
    return <BrandLoader fullScreen label="Loading product details..." />;
  }

  if (!product) {
    return (
      <div className="pd-notfound">
        <h2>Product not found</h2>
        <Link to="/shop" className="pd-back-btn">← Back to Shop</Link>
      </div>
    );
  }

  const discount = product.price.mrp > product.price.selling
    ? Math.round(((product.price.mrp - product.price.selling) / product.price.mrp) * 100)
    : 0;

  const sellerTag = product.farmer?.farmerId ? ` | Seller ID: ${product.farmer.farmerId}` : '';
  const waText = `${product.whatsappMessage || `I'm interested in ${product.name} (ID: ${product.productId})`}${sellerTag}`;
  const waUrl = `https://wa.me/919016011150?text=${encodeURIComponent(waText)}`;

  const baseImages = (product.images || []).filter(Boolean);
  const fallbackExtras = [
    baseImages[0] || '/image/sharbati-wheat.jpg',
    '/image/farmer-hands.png',
    '/image/home-grains.png',
    '/image/hero-v-shape.jpg'
  ];
  const galleryImages = [...baseImages];
  for (const extra of fallbackExtras) {
    if (galleryImages.length >= 4) break;
    if (!galleryImages.includes(extra)) galleryImages.push(extra);
  }
  while (galleryImages.length < 4) {
    galleryImages.push(baseImages[0] || '/image/sharbati-wheat.jpg');
  }
  const activeImage = galleryImages[activeImgIdx] || galleryImages[0];

  return (
    <div className="pd-page">
      {/* Toast Notification */}
      {toast && <div className="pd-toast">{toast}</div>}

      {/* ── Mobile & Desktop Top Bar with Brand Logo & Cart ── */}
      <header className="pd-topbar">
        <div className="pd-container pd-topbar-inner">
          <div className="pd-topbar-left">
            <Link to="/shop" className="pd-back-link" aria-label="Back to Shop">
              <ArrowLeft size={20} />
              <span className="pd-back-text">Back to Shop</span>
            </Link>
            <Link to="/" className="pd-brand-logo" aria-label="Healthify Haat">
              <img src="/image/logo.png" alt="Healthify Haat Logo" className="pd-logo-img" />
            </Link>
          </div>

          <div className="pd-topbar-actions">
            <Link
              to="/wishlist"
              id="pd-wishlist-btn"
              className="pd-icon-btn"
              title="My Wishlist"
            >
              <Heart size={20} fill={wishlistCount > 0 ? '#ef4444' : 'none'} color={wishlistCount > 0 ? '#ef4444' : '#2b3b2c'} />
              {wishlistCount > 0 && <span className="pd-badge-red">{wishlistCount}</span>}
            </Link>

            <Link to="/cart" id="pd-cart-btn" className="pd-icon-btn" title="View Cart">
              <ShoppingCart size={20} />
              {cartCount > 0 && <span className="pd-badge-red">{cartCount}</span>}
            </Link>
          </div>
        </div>
      </header>

      {/* ── Main Product Content ── */}
      <main className="pd-container pd-content">
        <div className="pd-layout">
          {/* Product Image Section (Amazon-style 4-image gallery) */}
          <div className="pd-image-section">
            <div className="pd-gallery">
              <div className="pd-thumbs" role="list" aria-label="Product images">
                {galleryImages.slice(0, 4).map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    className={`pd-thumb-btn ${activeImgIdx === idx ? 'active' : ''}`}
                    onClick={() => setActiveImgIdx(idx)}
                    onMouseEnter={() => setActiveImgIdx(idx)}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} view ${idx + 1}`}
                      onError={(e) => { e.currentTarget.src = '/image/sharbati-wheat.jpg'; }}
                    />
                  </button>
                ))}
              </div>

              <div className="pd-main-img">
                {activeImage ? (
                  <img
                    src={activeImage}
                    alt={product.name}
                    onError={(e) => { e.currentTarget.src = '/image/sharbati-wheat.jpg'; }}
                  />
                ) : (
                  <div className="pd-img-ph"><Leaf size={72} /></div>
                )}
                {discount > 0 && <div className="pd-discount-badge">{discount}% OFF</div>}
                <button
                  type="button"
                  className={`pd-floating-heart ${isWishlisted ? 'liked' : ''}`}
                  onClick={() => product && toggleWishlist(product)}
                  title={isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
                  aria-label="Save to Wishlist"
                >
                  <Heart size={18} fill={isWishlisted ? '#ef4444' : 'none'} color={isWishlisted ? '#ef4444' : '#6b7280'} />
                </button>
              </div>
            </div>
          </div>

          {/* Product Details Section */}
          <div className="pd-info-section">
            <div className="pd-meta">
              <span className="pd-category">{product.category}</span>
              {product.isOrganic && (
                <span className="pd-organic-badge">
                  <Leaf size={12} /> Certified Organic
                </span>
              )}
            </div>

            <h1 className="pd-name">{product.name}</h1>
            <p className="pd-product-id">Product ID: <strong>{product.productId}</strong></p>

            <div className="pd-price">
              <span className="pd-selling">₹{product.price.selling}</span>
              <span className="pd-unit">/{product.price.unit || 'kg'}</span>
              {product.price.mrp > product.price.selling && (
                <span className="pd-mrp">₹{product.price.mrp}</span>
              )}
              {discount > 0 && (
                <span className="pd-save-pill">Save ₹{product.price.mrp - product.price.selling}</span>
              )}
            </div>

            <p className="pd-desc">{product.description}</p>

            {/* Stock indicator */}
            <div className="pd-stock">
              <Package size={15} />
              <span>
                {product.stock?.quantity > 0
                  ? `In Stock (${product.stock.quantity} ${product.stock.unit || 'units'} available)`
                  : 'Currently Out of Stock'}
              </span>
            </div>

            {/* Desktop Quantity & Add to Cart */}
            {product.stock?.quantity > 0 && user?.role !== 'superuser' && (
              <div className="pd-buy">
                <div className="pd-qty">
                  <button type="button" onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="Decrease quantity">-</button>
                  <span>{qty}</span>
                  <button type="button" onClick={() => setQty(q => Math.min(product.stock.quantity, q + 1))} aria-label="Increase quantity">+</button>
                </div>
                <button
                  id="pd-add-cart"
                  className={`pd-add-btn ${added ? 'added' : ''}`}
                  onClick={handleAdd}
                  disabled={adding}
                >
                  {adding ? (
                    'Adding...'
                  ) : added ? (
                    <><Check size={18} /> Added to Cart</>
                  ) : (
                    <><ShoppingCart size={18} /> Add to Cart</>
                  )}
                </button>
              </div>
            )}

            {/* WhatsApp direct order */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="pd-whatsapp"
              className="pd-wa-btn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <span>Order Directly on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* ── Farmer / Seller Profile Section (Click to open full Seller Profile & All Products) ── */}
        {product.farmer && (
          <section className="pd-farmer-section">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <h2 className="pd-section-title" style={{ margin: 0 }}><Info size={18} /> About the Farmer / Seller</h2>
              <Link
                to={`/sellers/${product.farmer.farmerId}`}
                style={{ fontSize: '0.86rem', fontWeight: 700, color: '#1d5624', textDecoration: 'none', background: '#eef6ed', padding: '0.35rem 0.85rem', borderRadius: 999, border: '1px solid #cfe3cc' }}
              >
                View Seller Profile &amp; All Products →
              </Link>
            </div>
            <Link to={`/sellers/${product.farmer.farmerId}`} className="pd-farmer-card" style={{ textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}>
              <div className="pd-farmer-avatar">
                {product.farmer.photo ? (
                  <img src={product.farmer.photo} alt={product.farmer.name} />
                ) : (
                  <span>{product.farmer.name.charAt(0)}</span>
                )}
              </div>
              <div className="pd-farmer-info">
                <h3>
                  {product.farmer.brandName
                    ? `${product.farmer.brandName} — ${product.farmer.name}`
                    : product.farmer.name}
                </h3>
                <p className="pd-farmer-id">
                  Seller ID: <strong>{product.farmer.farmerId}</strong>
                  {(product.farmer.computedChemicalFreeYears || product.farmer.chemicalFreeYear) && (
                    <> • <strong>{product.farmer.computedChemicalFreeYears || product.farmer.chemicalFreeYear} Years</strong> Chemical-Free</>
                  )}
                </p>
                <div className="pd-farmer-location">
                  <MapPin size={13} />
                  {product.farmer.fullAddress || [product.farmer.village, product.farmer.district, product.farmer.state].filter(Boolean).join(', ')}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.45rem' }}>
                  {product.farmer.farmingType && (
                    <span className="pd-farming-badge"><Award size={12} /> {product.farmer.farmingType} farming</span>
                  )}
                  {product.farmer.awards && (
                    <span className="pd-farming-badge" style={{ background: '#fef3c7', color: '#92400e' }}>
                      🏆 {product.farmer.awards}
                    </span>
                  )}
                </div>
                {product.farmer.productsList && (
                  <p style={{ fontSize: '0.86rem', color: '#374151', marginTop: '0.55rem' }}>
                    <strong>Products:</strong> {product.farmer.productsList}
                  </p>
                )}
                {product.farmer.bio && (
                  <p className="pd-farmer-bio" style={{ whiteSpace: 'pre-line' }}>
                    {product.farmer.bio}
                  </p>
                )}
                {product.farmer.certifications?.length > 0 && (
                  <div className="pd-certs">
                    {product.farmer.certifications.map(c => <span key={c} className="pd-cert-tag">{c}</span>)}
                  </div>
                )}
              </div>
            </Link>
          </section>
        )}
      </main>

      {/* ── Sticky Bottom Bar for Mobile Devices (Instant Add/Order) ── */}
      {product.stock?.quantity > 0 && user?.role !== 'superuser' && (
        <div className="pd-mobile-sticky-action">
          <div className="pd-sticky-price">
            <span className="pd-sticky-amount">₹{product.price.selling}</span>
            <span className="pd-sticky-unit">/{product.price.unit || 'kg'}</span>
          </div>
          <div className="pd-sticky-controls">
            <div className="pd-sticky-qty">
              <button type="button" onClick={() => setQty(q => Math.max(1, q - 1))}>-</button>
              <span>{qty}</span>
              <button type="button" onClick={() => setQty(q => Math.min(product.stock.quantity, q + 1))}>+</button>
            </div>
            <button
              className={`pd-sticky-add-btn ${added ? 'added' : ''}`}
              onClick={handleAdd}
              disabled={adding}
            >
              {adding ? 'Adding...' : added ? <><Check size={16} /> Added</> : 'Add to Cart'}
            </button>
          </div>
        </div>
      )}

      {/* ── Mobile Navigation Dock (Matching Shop & Home) ── */}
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

export default ProductDetail;
