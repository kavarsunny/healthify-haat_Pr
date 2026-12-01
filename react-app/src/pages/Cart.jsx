import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingCart, Minus, Plus, Trash2, ArrowLeft,
  Home, Grid, User, ShieldCheck, Package
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Cart.css';

const Cart = () => {
  const { cart, updateItem, clearCart } = useCart();
  const { user, authFetch } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    street: '',
    city: '',
    state: '',
    pincode: ''
  });
  const [notes, setNotes] = useState('');
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState('');

  const handleQtyChange = async (item, delta) => {
    const newQty = item.quantity + delta;
    await updateItem(item.product.productId, newQty);
  };

  const handleCheckout = async () => {
    if (!address.street || !address.city || !address.pincode) {
      setError('Please fill in your delivery street, city, and pincode.');
      return;
    }
    setCheckingOut(true);
    setError('');
    const data = await authFetch('/cart/checkout', {
      method: 'POST',
      body: JSON.stringify({ deliveryAddress: address, notes })
    });
    if (data.success) {
      window.open(data.whatsappUrl, '_blank');
      navigate(data.orderId ? `/orders?placed=${data.orderId}` : '/orders');
    } else {
      setError(data.message || 'Checkout failed. Please try again.');
    }
    setCheckingOut(false);
  };

  const cartCount = cart?.count || 0;

  if (!cart.items?.length) {
    return (
      <div className="cart-page">
        {/* Top Header */}
        <header className="cart-topbar">
          <div className="cart-container cart-topbar-inner">
            <Link to="/shop" className="cart-back-link">
              <ArrowLeft size={18} />
              <span>Back to Shop</span>
            </Link>
            <Link to="/" className="cart-brand-logo">
              <img src="/image/logo.png" alt="Healthify Haat Logo" className="cart-logo-img" />
            </Link>
            <Link to="/orders" className="cart-orders-link" title="My Orders">
              <Package size={16} />
              <span>Orders</span>
            </Link>
          </div>
        </header>

        <div className="cart-container cart-empty-wrap">
          <div className="cart-empty-card">
            <div className="cart-empty-icon-wrap">
              <ShoppingCart size={54} color="#0f592f" />
            </div>
            <h2>Your cart is currently empty</h2>
            <p>Explore our fresh harvest of grains, spices, ghee, and cold-pressed oils straight from our farmers &amp; sellers.</p>
            <Link to="/shop" className="cart-shop-now-btn" id="go-shop-btn">
              Explore Products
            </Link>
          </div>
        </div>

        {/* Mobile Navigation Dock */}
        <nav className="shop-mobile-dock">
          <Link to="/" className="mobile-dock-btn">
            <Home size={20} />
            <span>Home</span>
          </Link>
          <Link to="/shop" className="mobile-dock-btn">
            <Grid size={20} />
            <span>Shop</span>
          </Link>
          <Link to="/cart" className="mobile-dock-btn active">
            <div className="dock-cart-wrap">
              <ShoppingCart size={20} />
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
  }

  return (
    <div className="cart-page">
      {/* Top Header */}
      <header className="cart-topbar">
        <div className="cart-container cart-topbar-inner">
          <Link to="/shop" className="cart-back-link">
            <ArrowLeft size={18} />
            <span className="cart-back-text">Back to Shop</span>
          </Link>
          <Link to="/" className="cart-brand-logo">
            <img src="/image/logo.png" alt="Healthify Haat Logo" className="cart-logo-img" />
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Link to="/orders" className="cart-orders-link" title="My Orders">
              <Package size={16} />
              <span>Orders</span>
            </Link>
            <div className="cart-count-pill">
              {cart.count} {cart.count === 1 ? 'item' : 'items'}
            </div>
          </div>
        </div>
      </header>

      <main className="cart-container cart-main-content">
        <div className="cart-header-title-row">
          <h1 className="cart-page-heading">Your Shopping Bag</h1>
          <button id="clear-cart-btn" className="clear-cart-link" onClick={clearCart}>
            Clear Cart
          </button>
        </div>

        <div className="cart-layout">
          {/* Cart Items List */}
          <section className="cart-items-section">
            <div className="cart-items-list">
              {cart.items.map(item => (
                <article key={item.product.productId} className="cart-item-card" id={`cart-item-${item.product.productId}`}>
                  {/* Product thumbnail */}
                  <div className="cart-item-thumb">
                    {item.product.images?.[0] ? (
                      <img src={item.product.images[0]} alt={item.product.name} />
                    ) : (
                      <div className="cart-thumb-ph">🌿</div>
                    )}
                  </div>

                  {/* Information & Controls */}
                  <div className="cart-item-body">
                    <div className="cart-item-top-row">
                      <div className="cart-item-details">
                        <Link to={`/shop/product/${item.product.productId}`} className="cart-item-title-link">
                          <h3 className="cart-item-title">{item.product.name}</h3>
                        </Link>
                        <div className="cart-item-meta">
                          <span className="cart-item-rate">₹{item.product.price.selling}/{item.product.price.unit || 'kg'}</span>
                          {item.product.farmer && (
                            <span className="cart-item-farmer-tag">by {item.product.farmer.name}</span>
                          )}
                        </div>
                      </div>
                      <button
                        className="cart-remove-icon-btn"
                        onClick={() => handleQtyChange(item, -item.quantity)}
                        title="Remove item"
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="cart-item-bottom-row">
                      <div className="cart-qty-stepper">
                        <button
                          id={`qty-minus-${item.product.productId}`}
                          onClick={() => handleQtyChange(item, -1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          id={`qty-plus-${item.product.productId}`}
                          onClick={() => handleQtyChange(item, +1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <div className="cart-item-total-price">
                        ₹{item.subtotal}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Checkout & Address Sidebar */}
          <aside className="cart-sidebar">
            {/* Order Summary */}
            <div className="cart-card cart-summary-card">
              <h2 className="cart-card-title">Order Summary</h2>
              <div className="cart-summary-row">
                <span>Items Subtotal ({cart.count})</span>
                <span className="summary-val">₹{cart.total}</span>
              </div>
              <div className="cart-summary-row">
                <span>Direct Farmer &amp; Seller Delivery</span>
                <span className="summary-val free-delivery">FREE</span>
              </div>
              <div className="cart-summary-divider" />
              <div className="cart-summary-row cart-total-row">
                <span>Total Amount</span>
                <span className="summary-val total-price">₹{cart.total}</span>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="cart-card cart-address-card">
              <h2 className="cart-card-title">Delivery Address</h2>
              {error && <div className="cart-alert-error">{error}</div>}

              <div className="cart-addr-form">
                <div className="cart-form-group">
                  <input
                    id="addr-name"
                    type="text"
                    placeholder="Full Name *"
                    value={address.name}
                    onChange={e => setAddress({ ...address, name: e.target.value })}
                    required
                  />
                </div>
                <div className="cart-form-group">
                  <input
                    id="addr-phone"
                    type="tel"
                    placeholder="Mobile Number *"
                    value={address.phone}
                    onChange={e => setAddress({ ...address, phone: e.target.value })}
                    required
                  />
                </div>
                <div className="cart-form-group">
                  <input
                    id="addr-street"
                    type="text"
                    placeholder="House / Flat / Street / Area *"
                    value={address.street}
                    onChange={e => setAddress({ ...address, street: e.target.value })}
                    required
                  />
                </div>
                <div className="cart-addr-row">
                  <input
                    id="addr-city"
                    type="text"
                    placeholder="City *"
                    value={address.city}
                    onChange={e => setAddress({ ...address, city: e.target.value })}
                    required
                  />
                  <input
                    id="addr-pincode"
                    type="text"
                    placeholder="Pincode *"
                    value={address.pincode}
                    onChange={e => setAddress({ ...address, pincode: e.target.value })}
                    required
                  />
                </div>
                <div className="cart-form-group">
                  <input
                    id="addr-state"
                    type="text"
                    placeholder="State (e.g. Gujarat)"
                    value={address.state}
                    onChange={e => setAddress({ ...address, state: e.target.value })}
                  />
                </div>
                <div className="cart-form-group">
                  <textarea
                    id="order-notes"
                    placeholder="Special delivery instructions or seller notes (optional)"
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                  />
                </div>

                <button
                  id="checkout-btn"
                  className="cart-checkout-whatsapp-btn"
                  onClick={handleCheckout}
                  disabled={checkingOut}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  <span>{checkingOut ? 'Placing Order...' : `Confirm & Pay ₹${cart.total} via WhatsApp`}</span>
                </button>
                <p className="cart-checkout-hint">
                  Instant confirmation with our team directly on WhatsApp. Cash / UPI on delivery.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Mobile Navigation Dock */}
      <nav className="shop-mobile-dock">
        <Link to="/" className="mobile-dock-btn">
          <Home size={20} />
          <span>Home</span>
        </Link>
        <Link to="/shop" className="mobile-dock-btn">
          <Grid size={20} />
          <span>Shop</span>
        </Link>
        <Link to="/cart" className="mobile-dock-btn active">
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

export default Cart;
