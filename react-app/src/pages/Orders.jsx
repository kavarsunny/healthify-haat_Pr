import React, { useState, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import {
  Package, Truck, CheckCircle2, Clock, XCircle, Search,
  RefreshCw, ShoppingBag, ArrowLeft, Copy, Check, MessageCircle,
  Home, Grid, ShoppingCart, User, ShieldCheck, MapPin, ChevronDown, ChevronUp
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Orders.css';

const STATUS_STEPS = [
  { key: 'pending', label: 'Order Placed', desc: 'Received & awaiting confirmation' },
  { key: 'confirmed', label: 'Confirmed', desc: 'Approved by Healthify Haat' },
  { key: 'processing', label: 'Packing Fresh', desc: 'Packaged directly from farm' },
  { key: 'shipped', label: 'Out for Delivery', desc: 'Dispatched to your address' },
  { key: 'delivered', label: 'Delivered', desc: 'Delivered to your doorstep' }
];

const STATUS_CONFIG = {
  pending: {
    label: 'Pending Confirmation',
    color: '#b45309',
    bg: '#fffbeb',
    border: '#fde68a',
    icon: <Clock size={16} />,
    headline: 'Order placed & waiting for admin review'
  },
  confirmed: {
    label: 'Order Confirmed',
    color: '#0369a1',
    bg: '#f0f9ff',
    border: '#bae6fd',
    icon: <CheckCircle2 size={16} />,
    headline: 'Your order is confirmed and scheduled for harvest'
  },
  processing: {
    label: 'Packing Fresh Harvest',
    color: '#4338ca',
    bg: '#eef2ff',
    border: '#c7d2fe',
    icon: <Package size={16} />,
    headline: 'Our farmers are safely packaging your items'
  },
  shipped: {
    label: 'Out for Delivery',
    color: '#0e7490',
    bg: '#ecfeff',
    border: '#a5f3fc',
    icon: <Truck size={16} />,
    headline: 'Package is on the way to your delivery address'
  },
  delivered: {
    label: 'Delivered',
    color: '#15803d',
    bg: '#f0fdf4',
    border: '#bbf7d0',
    icon: <CheckCircle2 size={16} />,
    headline: 'Order completed and delivered successfully'
  },
  cancelled: {
    label: 'Cancelled',
    color: '#b91c1c',
    bg: '#fef2f2',
    border: '#fecaca',
    icon: <XCircle size={16} />,
    headline: 'This order has been cancelled'
  }
};

const getStepIndex = (status) => {
  if (status === 'cancelled') return -1;
  const idx = STATUS_STEPS.findIndex(s => s.key === status);
  return idx === -1 ? 0 : idx;
};

const Orders = () => {
  const { user, authFetch } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const placedOrderId = searchParams.get('placed');

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [trackedOrder, setTrackedOrder] = useState(null);
  const [trackError, setTrackError] = useState('');
  const [trackLoading, setTrackLoading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [expandedOrders, setExpandedOrders] = useState({});

  const cartCount = cart?.count || 0;

  // Load user orders if logged in
  const loadUserOrders = async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    try {
      const res = await authFetch('/orders');
      if (res.success && Array.isArray(res.data)) {
        setOrders(res.data);
      }
    } catch (err) {
      console.error('Failed to load orders', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUserOrders();
  }, [user]);

  // If redirected with ?placed=ORD-XXXX, or ?track=ORD-XXXX
  useEffect(() => {
    const idToLookup = placedOrderId || searchParams.get('track');
    if (idToLookup) {
      setSearchInput(idToLookup);
      performTrack(idToLookup);
    }
  }, [placedOrderId, searchParams]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadUserOrders();
    if (trackedOrder) {
      await performTrack(trackedOrder.orderId);
    }
    setTimeout(() => setRefreshing(false), 500);
  };

  const performTrack = async (orderId) => {
    const cleanId = orderId?.trim();
    if (!cleanId) return;
    setTrackLoading(true);
    setTrackError('');
    try {
      // First attempt authFetch if logged in, fallback to public tracking endpoint
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const res = await fetch(`${API_URL}/orders/track/${encodeURIComponent(cleanId)}`);
      const data = await res.json();
      if (data.success && data.data) {
        setTrackedOrder(data.data);
      } else {
        setTrackError(data.message || 'Order not found. Please verify the Order ID.');
        setTrackedOrder(null);
      }
    } catch (err) {
      setTrackError('Could not fetch order status. Please check your connection.');
      setTrackedOrder(null);
    } finally {
      setTrackLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    performTrack(searchInput);
  };

  const handleCopyId = (id) => {
    navigator.clipboard?.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleExpand = (orderId) => {
    setExpandedOrders(prev => ({
      ...prev,
      [orderId]: !prev[orderId]
    }));
  };

  return (
    <div className="orders-page">
      {/* ── Top Header ── */}
      <header className="orders-topbar">
        <div className="orders-container orders-topbar-inner">
          <Link to="/shop" className="orders-back-link">
            <ArrowLeft size={18} />
            <span>Back to Shop</span>
          </Link>
          <Link to="/" className="orders-brand-logo">
            <img src="/image/logo.png" alt="Healthify Haat Logo" className="orders-logo-img" />
          </Link>
          <button
            type="button"
            className="orders-refresh-btn"
            onClick={handleRefresh}
            title="Refresh order status"
            disabled={refreshing}
          >
            <RefreshCw size={16} className={refreshing ? 'orders-spin' : ''} />
            <span className="orders-refresh-text">Refresh</span>
          </button>
        </div>
      </header>

      <main className="orders-container orders-main">
        {/* ── Page Hero & Tracker Search Bar ── */}
        <section className="orders-hero-section">
          <div className="orders-hero-badge">
            <Package size={16} />
            <span>Live Order Tracking</span>
          </div>
          <h1 className="orders-hero-title">Track Your Orders & Status</h1>
          <p className="orders-hero-subtitle">
            Monitor real-time farm fulfillment status directly updated by our team.
          </p>

          {/* Search Bar for Direct Order ID Lookup */}
          <form className="orders-search-form" onSubmit={handleSearchSubmit}>
            <div className="orders-search-input-wrap">
              <Search size={18} className="orders-search-icon" />
              <input
                type="text"
                className="orders-search-input"
                placeholder="Enter Order ID (e.g. ORD-B2F83A...)"
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="orders-search-btn"
              disabled={trackLoading || !searchInput.trim()}
            >
              {trackLoading ? 'Searching...' : 'Track Order'}
            </button>
          </form>

          {trackError && (
            <div className="orders-track-error">
              <span>⚠️</span>
              <span>{trackError}</span>
            </div>
          )}
        </section>

        {/* ── Newly Placed Order Banner ── */}
        {placedOrderId && (
          <section className="orders-placed-banner">
            <div className="orders-placed-icon">🎉</div>
            <div className="orders-placed-text">
              <h3>Order Placed Successfully!</h3>
              <p>
                Your order <strong>{placedOrderId}</strong> has been received and opened on WhatsApp.
                Watch its real-time progress below as our admin confirms and dispatches it!
              </p>
            </div>
          </section>
        )}

        {/* ── If Direct Tracked Order Result is Active ── */}
        {trackedOrder && (
          <section className="orders-tracked-result-section">
            <div className="orders-section-header">
              <h2>Tracking Result for #{trackedOrder.orderId}</h2>
              <button
                type="button"
                className="orders-clear-track-btn"
                onClick={() => { setTrackedOrder(null); setSearchInput(''); }}
              >
                Clear Search
              </button>
            </div>
            <OrderCard
              order={trackedOrder}
              onCopy={handleCopyId}
              isCopied={copiedId === trackedOrder.orderId}
              isExpanded={expandedOrders[trackedOrder.orderId] ?? true}
              onToggleExpand={() => toggleExpand(trackedOrder.orderId)}
            />
          </section>
        )}

        {/* ── My Orders List (If Logged In) ── */}
        {user ? (
          <section className="orders-list-section">
            <div className="orders-section-header">
              <h2>My Order History ({orders.length})</h2>
              <button
                type="button"
                className="orders-quick-refresh"
                onClick={handleRefresh}
                title="Check latest status"
              >
                <RefreshCw size={14} className={refreshing ? 'orders-spin' : ''} />
                <span>Sync with Admin</span>
              </button>
            </div>

            {loading ? (
              <div className="orders-loading-state">
                <div className="orders-spinner" />
                <p>Loading your orders...</p>
              </div>
            ) : orders.length === 0 ? (
              <div className="orders-empty-state">
                <div className="orders-empty-icon">🌾</div>
                <h3>No Orders Yet</h3>
                <p>Explore our fresh harvest of cold-pressed oils, pure A2 desi ghee, and organic spices.</p>
                <Link to="/shop" className="orders-explore-btn">
                  Explore Products
                </Link>
              </div>
            ) : (
              <div className="orders-cards-grid">
                {orders.map(order => (
                  <OrderCard
                    key={order.orderId}
                    order={order}
                    onCopy={handleCopyId}
                    isCopied={copiedId === order.orderId}
                    isExpanded={expandedOrders[order.orderId] ?? (order.orderId === placedOrderId)}
                    onToggleExpand={() => toggleExpand(order.orderId)}
                  />
                ))}
              </div>
            )}
          </section>
        ) : (
          !trackedOrder && (
            <section className="orders-login-prompt">
              <div className="orders-login-card">
                <div className="orders-login-icon">
                  <User size={36} color="#1d5624" />
                </div>
                <h3>Sign in to View Full Order History</h3>
                <p>
                  Log in with your customer account to see all past and present orders, or use the search bar above to track any specific Order ID.
                </p>
                <Link to="/login" className="orders-login-btn">
                  Sign In to Healthify Haat
                </Link>
              </div>
            </section>
          )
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
        <Link to="/cart" className="mobile-dock-btn">
          <div className="dock-cart-wrap">
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="dock-badge">{cartCount}</span>}
          </div>
          <span>Cart</span>
        </Link>
        <Link to="/orders" className="mobile-dock-btn active">
          <Package size={20} />
          <span>Orders</span>
        </Link>
        {user?.role === 'superuser' ? (
          <Link to="/admin" className="mobile-dock-btn">
            <ShieldCheck size={20} />
            <span>Admin</span>
          </Link>
        ) : (
          <Link to={user ? "/orders" : "/login"} className="mobile-dock-btn">
            <User size={20} />
            <span>{user ? 'Account' : 'Login'}</span>
          </Link>
        )}
      </nav>
    </div>
  );
};

// ── Single Order Card with Timeline & Item Details ─────────────
const OrderCard = ({ order, onCopy, isCopied, isExpanded, onToggleExpand }) => {
  const statusKey = order.status || 'pending';
  const config = STATUS_CONFIG[statusKey] || STATUS_CONFIG.pending;
  const currentStepIdx = getStepIndex(statusKey);
  const isCancelled = statusKey === 'cancelled';

  const orderDate = new Date(order.createdAt || order.placedAt || Date.now()).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const waHelpMessage = encodeURIComponent(
    `Hello Healthify Haat! I'd like an update on my order #${order.orderId} (Status: ${config.label}).`
  );
  const waHelpUrl = `https://wa.me/919016011150?text=${waHelpMessage}`;

  return (
    <div className={`order-card ${isCancelled ? 'cancelled-card' : ''}`} id={`order-${order.orderId}`}>
      {/* ── Card Header ── */}
      <div className="order-card-header">
        <div className="order-header-left">
          <div className="order-id-row">
            <span className="order-id-label">Order</span>
            <code className="order-id-badge">{order.orderId}</code>
            <button
              type="button"
              className="order-copy-btn"
              onClick={() => onCopy(order.orderId)}
              title="Copy Order ID"
            >
              {isCopied ? <Check size={14} color="#16a34a" /> : <Copy size={14} />}
              <span>{isCopied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <div className="order-date-text">{orderDate}</div>
        </div>

        {/* Live Admin-controlled Status Pill */}
        <div
          className="order-status-badge"
          style={{ background: config.bg, color: config.color, borderColor: config.border }}
        >
          {config.icon}
          <span>{config.label}</span>
        </div>
      </div>

      {/* ── Live Status Stepper Timeline ── */}
      <div className="order-stepper-container">
        {isCancelled ? (
          <div className="order-cancelled-notice">
            <XCircle size={20} color="#b91c1c" />
            <div>
              <strong>Order Cancelled by Healthify Haat Admin</strong>
              <p>If you have any questions or paid an advance, please chat with us on WhatsApp.</p>
            </div>
          </div>
        ) : (
          <div className="order-stepper">
            {STATUS_STEPS.map((step, idx) => {
              const isPassed = idx < currentStepIdx;
              const isCurrent = idx === currentStepIdx;
              const isPending = idx > currentStepIdx;

              return (
                <div
                  key={step.key}
                  className={`stepper-step ${isPassed ? 'passed' : ''} ${isCurrent ? 'current' : ''} ${isPending ? 'pending' : ''}`}
                >
                  <div className="stepper-node-wrap">
                    {idx > 0 && <div className={`stepper-line ${idx <= currentStepIdx ? 'active' : ''}`} />}
                    <div className="stepper-dot">
                      {isPassed ? (
                        <Check size={13} strokeWidth={3} />
                      ) : isCurrent ? (
                        <div className="stepper-pulse-dot" />
                      ) : (
                        <span className="stepper-num">{idx + 1}</span>
                      )}
                    </div>
                  </div>
                  <div className="stepper-info">
                    <span className="stepper-label">{step.label}</span>
                    <span className="stepper-desc">{step.desc}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Status Hint / Note ── */}
      <div className="order-status-note-bar">
        <div className="order-status-headline">
          <span className="order-status-bullet" style={{ background: config.color }} />
          <span>{config.headline}</span>
        </div>
        <a
          href={waHelpUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="order-whatsapp-help-btn"
          title="Ask admin on WhatsApp"
        >
          <MessageCircle size={15} />
          <span>WhatsApp Update</span>
        </a>
      </div>

      {/* ── Order Summary Row ── */}
      <div className="order-summary-row">
        <div className="order-summary-col">
          <span className="summary-label">Items</span>
          <span className="summary-value">{order.items?.length || 0} product(s)</span>
        </div>
        <div className="order-summary-col">
          <span className="summary-label">Total Amount</span>
          <span className="summary-value price">₹{order.totalAmount}</span>
        </div>
        <div className="order-summary-col">
          <span className="summary-label">Order Type</span>
          <span className="summary-value type">{order.orderType === 'whatsapp' ? 'WhatsApp Direct' : 'Online'}</span>
        </div>
        <button
          type="button"
          className="order-expand-toggle-btn"
          onClick={onToggleExpand}
        >
          <span>{isExpanded ? 'Hide Details' : 'View Items & Address'}</span>
          {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      {/* ── Expandable Details (Products & Address) ── */}
      {isExpanded && (
        <div className="order-details-drawer">
          {/* Items List */}
          <div className="order-items-sublist">
            <h4 className="drawer-subtitle">Items in this Order</h4>
            <div className="order-items-grid">
              {order.items?.map((item, idx) => (
                <div key={idx} className="order-item-row">
                  <div className="order-item-icon">🌿</div>
                  <div className="order-item-meta">
                    <div className="order-item-title">
                      {item.product?.productId ? (
                        <Link to={`/shop/product/${item.product.productId}`} className="order-item-link">
                          {item.name || item.product?.name || item.productId}
                        </Link>
                      ) : (
                        <span>{item.name || item.productId}</span>
                      )}
                    </div>
                    <div className="order-item-qty-price">
                      Qty: <strong>{item.quantity}</strong> × ₹{item.price || (item.subtotal ? Math.round(item.subtotal / item.quantity) : '—')}
                    </div>
                  </div>
                  <div className="order-item-subtotal">
                    ₹{item.subtotal || ((item.price || 0) * item.quantity)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery & Notes Section */}
          <div className="order-meta-info-grid">
            {order.deliveryAddress && (
              <div className="order-address-box">
                <div className="meta-box-title">
                  <MapPin size={15} color="#1d5624" />
                  <span>Delivery Address</span>
                </div>
                <p className="meta-box-text">
                  {[
                    order.deliveryAddress.street,
                    order.deliveryAddress.city,
                    order.deliveryAddress.state,
                    order.deliveryAddress.pincode
                  ].filter(Boolean).join(', ')}
                </p>
              </div>
            )}
            {order.notes && (
              <div className="order-notes-box">
                <div className="meta-box-title">
                  <span>📝</span>
                  <span>Customer Note</span>
                </div>
                <p className="meta-box-text">{order.notes}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
