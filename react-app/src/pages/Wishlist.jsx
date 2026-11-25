import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Heart, ShoppingCart, Trash2, ArrowLeft, Star,
  ShieldCheck, Leaf, Home, Grid, User, Package
} from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Wishlist.css';

const Wishlist = () => {
  const { wishlist, wishlistCount, removeFromWishlist, moveToCart, clearWishlist } = useWishlist();
  const { cart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [movingId, setMovingId] = useState(null);

  const cartCount = cart?.count || 0;

  // Fetch full details of products in wishlist
  useEffect(() => {
    const fetchWishlistProducts = async () => {
      setLoading(true);
      try {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
        const res = await fetch(`${API_URL}/products?limit=100`);
        const data = await res.json();
        if (data.success && Array.isArray(data.data)) {
          // Extract wishlisted IDs
          const wishlistedIds = wishlist.map(item => (typeof item === 'string' ? item : item.productId));
          const matched = data.data.filter(p => wishlistedIds.includes(p.productId));
          setProducts(matched);
        }
      } catch (err) {
        console.error('Failed to load wishlisted products', err);
      } finally {
        setLoading(false);
      }
    };

    fetchWishlistProducts();
  }, [wishlist]);

  const handleMoveToCart = async (product) => {
    setMovingId(product.productId);
    await moveToCart(product);
    setMovingId(null);
  };

  return (
    <div className="wishlist-page">
      {/* ── Top Header ── */}
      <header className="wishlist-topbar">
        <div className="wishlist-container wishlist-topbar-inner">
          <Link to="/shop" className="wishlist-back-link">
            <ArrowLeft size={18} />
            <span>Back to Shop</span>
          </Link>
          <Link to="/" className="wishlist-brand-logo">
            <img src="/image/logo.png" alt="Healthify Haat Logo" className="wishlist-logo-img" />
          </Link>
          <Link to="/cart" className="wishlist-cart-link" title="Cart">
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="wishlist-cart-badge">{cartCount}</span>}
          </Link>
        </div>
      </header>

      <main className="wishlist-container wishlist-main">
        {/* ── Page Header Bar (Flipkart Style) ── */}
        <div className="wishlist-header-bar">
          <div className="wishlist-header-title-wrap">
            <h1 className="wishlist-title">My Wishlist</h1>
            <span className="wishlist-count-badge">({products.length} {products.length === 1 ? 'item' : 'items'})</span>
          </div>
          {products.length > 0 && (
            <button
              type="button"
              className="wishlist-clear-all-btn"
              onClick={clearWishlist}
            >
              Clear All
            </button>
          )}
        </div>

        {/* ── Loading State ── */}
        {loading ? (
          <div className="wishlist-loading-state">
            <div className="wishlist-spinner" />
            <p>Loading your favorite organic harvests...</p>
          </div>
        ) : products.length === 0 ? (
          /* ── Empty State (Flipkart Style) ── */
          <div className="wishlist-empty-card">
            <div className="wishlist-empty-icon-wrap">
              <Heart size={54} color="#dc2626" fill="#fee2e2" />
            </div>
            <h2>Empty Wishlist</h2>
            <p>You have no items in your wishlist. Start adding fresh organic harvests you love!</p>
            <Link to="/shop" className="wishlist-explore-btn">
              Explore Products
            </Link>
          </div>
        ) : (
          /* ── Products List (Flipkart E-Commerce Card Style) ── */
          <div className="wishlist-items-list">
            {products.map(product => {
              const mrp = product.price?.mrp || 0;
              const selling = product.price?.selling || 0;
              const discount = mrp > selling ? Math.round(((mrp - selling) / mrp) * 100) : 0;
              const imageSrc = product.images?.[0] || '/image/sharbati-wheat.jpg';

              return (
                <div key={product.productId} className="wishlist-item-card" id={`wishlist-card-${product.productId}`}>
                  {/* Left: Product Image */}
                  <Link to={`/shop/product/${product.productId}`} className="wishlist-item-img-link">
                    <img src={imageSrc} alt={product.name} className="wishlist-item-img" />
                    {product.isOrganic && (
                      <span className="wishlist-organic-pill">
                        <Leaf size={11} /> 100% Organic
                      </span>
                    )}
                  </Link>

                  {/* Middle: Product Info */}
                  <div className="wishlist-item-info">
                    <Link to={`/shop/product/${product.productId}`} className="wishlist-item-title">
                      {product.name}
                    </Link>

                    {/* Rating Pill (Flipkart Green Pill Style) */}
                    <div className="wishlist-rating-row">
                      <span className="wishlist-rating-pill">
                        {product.ratings?.average || 4.8} <Star size={12} fill="#ffffff" color="#ffffff" />
                      </span>
                      <span className="wishlist-ratings-count">({product.ratings?.count || 120} reviews)</span>
                    </div>

                    {/* Price Block */}
                    <div className="wishlist-price-row">
                      <span className="wishlist-selling-price">₹{selling}</span>
                      {mrp > selling && (
                        <>
                          <span className="wishlist-mrp-price">₹{mrp}</span>
                          <span className="wishlist-discount-pill">{discount}% OFF</span>
                        </>
                      )}
                      <span className="wishlist-unit-text">per {product.price?.unit || 'kg'}</span>
                    </div>

                    {/* Farmer Origin */}
                    {product.farmer && (
                      <div className="wishlist-farmer-tag">
                        <span>🌿</span>
                        <span>Farmed by <strong>{product.farmer.name}</strong> • {[product.farmer.village, product.farmer.state].filter(Boolean).join(', ')}</span>
                      </div>
                    )}

                    <div className="wishlist-stock-text">
                      <span className="stock-dot" />
                      <span>In Stock • Direct Farm Harvest</span>
                    </div>
                  </div>

                  {/* Right / Actions: Move to Cart & Delete */}
                  <div className="wishlist-item-actions">
                    <button
                      type="button"
                      className="wishlist-move-to-cart-btn"
                      onClick={() => handleMoveToCart(product)}
                      disabled={movingId === product.productId}
                    >
                      <ShoppingCart size={16} />
                      <span>{movingId === product.productId ? 'Moving...' : 'MOVE TO CART'}</span>
                    </button>
                    <button
                      type="button"
                      className="wishlist-remove-btn"
                      onClick={() => removeFromWishlist(product.productId)}
                      title="Remove from Wishlist"
                    >
                      <Trash2 size={16} />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* ── Mobile-First Bottom Navigation Dock ── */}
      <nav className="shop-mobile-dock">
        <Link to="/" className="mobile-dock-btn">
          <Home size={20} />
          <span>Home</span>
        </Link>
        <Link to="/shop" className="mobile-dock-btn">
          <Grid size={20} />
          <span>Shop</span>
        </Link>
        <Link to="/wishlist" className="mobile-dock-btn active">
          <div className="dock-cart-wrap">
            <Heart size={20} fill="#dc2626" color="#dc2626" />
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
      </nav>
    </div>
  );
};

export default Wishlist;
