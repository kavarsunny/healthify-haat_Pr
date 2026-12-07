import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Package, Users, ShoppingBag, Leaf, Plus, LogOut,
  BarChart2, Edit2, Trash2, Grid, Image as ImageIcon, Search, RefreshCw, Menu, X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import BrandLoader from '../components/BrandLoader';
import ImageUploader from '../components/ImageUploader';
import './Admin.css';

const Admin = () => {
  const { user, authFetch, logout } = useAuth();
  const navigate = useNavigate();

  const [tab, setTab] = useState('dashboard');
  const [dashboard, setDashboard] = useState(null);
  const [products, setProducts] = useState([]);
  const [farmers, setFarmers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [mediaItems, setMediaItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [productCatFilter, setProductCatFilter] = useState('all');
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Modals (null = closed, {} = create, existing obj = edit)
  const [productModal, setProductModal] = useState(null);
  const [sellerModal, setSellerModal] = useState(null);
  const [categoryModal, setCategoryModal] = useState(null);
  const [mediaModal, setMediaModal] = useState(null);

  useEffect(() => {
    if (!user || user.role !== 'superuser') { navigate('/login'); return; }
    loadAll();
  }, [user]);

  const loadAll = async () => {
    setLoading(true);
    const [dash, prods, farmsData, catsData, mediaData, ords] = await Promise.all([
      authFetch('/admin/dashboard'),
      authFetch('/products?limit=100'),
      authFetch('/farmers?all=true'),
      authFetch('/categories?all=true'),
      authFetch('/media?all=true'),
      authFetch('/admin/orders?limit=50')
    ]);
    if (dash.success) setDashboard(dash.data);
    if (prods.success) setProducts(prods.data);
    if (farmsData.success) setFarmers(farmsData.data);
    if (catsData.success) setCategories(catsData.data);
    if (mediaData.success) setMediaItems(mediaData.data);
    if (ords.success) setOrders(ords.data);
    setLoading(false);
  };

  const handleLogout = () => { logout(); navigate('/'); };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm(`Delete product ${productId}?`)) return;
    const res = await authFetch(`/products/${productId}`, { method: 'DELETE' });
    if (res.success) loadAll();
  };

  const handleDeleteSeller = async (farmerId) => {
    if (!window.confirm(`Delete seller/farmer ${farmerId}?`)) return;
    const res = await authFetch(`/farmers/${farmerId}`, { method: 'DELETE' });
    if (res.success) loadAll();
  };

  const handleDeleteCategory = async (cat) => {
    if (!window.confirm(`Delete category "${cat.label}"?`)) return;
    const res = await authFetch(`/categories/${cat._id}`, { method: 'DELETE' });
    if (res.success) loadAll();
  };

  const handleDeleteMedia = async (item) => {
    if (!window.confirm(`Delete banner/photo "${item.title}"?`)) return;
    const res = await authFetch(`/media/${item._id}`, { method: 'DELETE' });
    if (res.success) loadAll();
  };

  if (loading) return <BrandLoader fullScreen label="Loading admin dashboard..." />;

  const navGroups = [
    {
      group: 'OVERVIEW',
      items: [
        { key: 'dashboard', icon: <BarChart2 size={18} />, label: 'Dashboard', sub: 'Analytics & revenue' }
      ]
    },
    {
      group: 'CATALOG & SELLERS',
      items: [
        { key: 'products', icon: <Package size={18} />, label: 'Products', sub: 'Items, pricing & 4 photos', count: products.length },
        { key: 'categories', icon: <Grid size={18} />, label: 'Categories', sub: 'Collections & banners', count: categories.length },
        { key: 'farmers', icon: <Leaf size={18} />, label: 'About Sellers', sub: 'Profiles, stories & awards', count: farmers.length }
      ]
    },
    {
      group: 'STOREFRONT & ORDERS',
      items: [
        { key: 'media', icon: <ImageIcon size={18} />, label: 'Banners & Photos', sub: 'Website & hero visuals', count: mediaItems.length },
        { key: 'orders', icon: <ShoppingBag size={18} />, label: 'Orders', sub: 'Track & fulfill orders', count: orders.length }
      ]
    }
  ];

  const handleSelectTab = (key) => {
    setTab(key);
    setSidebarOpen(false);
  };

  return (
    <div className="admin-page">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div className="admin-sidebar-backdrop" onClick={() => setSidebarOpen(false)} />
      )}

      {/* 2-Line Grouped Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="admin-logo-wrap">
          <Link to="/" title="Go to Website" className="admin-brand-link">
            <img src="/image/logo.png" alt="Healthify Haat Logo" className="admin-navbar-logo" />
            <div>
              <div className="admin-brand-name">Healthify Haat</div>
              <div className="admin-brand-tag">Commerce Console</div>
            </div>
          </Link>
          <button type="button" className="admin-sidebar-close-btn" onClick={() => setSidebarOpen(false)} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>

        <div className="admin-user-info">
          <div className="admin-avatar">{user?.name?.charAt(0)}</div>
          <div style={{ minWidth: 0 }}>
            <div className="admin-name">{user?.name}</div>
            <div className="admin-role">Super Admin</div>
          </div>
        </div>

        <nav className="admin-nav">
          {navGroups.map(grp => (
            <div key={grp.group} className="admin-nav-group">
              <div className="admin-nav-group-label">{grp.group}</div>
              {grp.items.map(item => (
                <button
                  key={item.key}
                  id={`nav-${item.key}`}
                  className={`admin-nav-btn ${tab === item.key ? 'active' : ''}`}
                  onClick={() => handleSelectTab(item.key)}
                >
                  <span className="admin-nav-icon-box">{item.icon}</span>
                  <span className="admin-nav-text">
                    <span className="admin-nav-title-row">
                      <span className="admin-nav-title">{item.label}</span>
                      {typeof item.count === 'number' && (
                        <span className="admin-nav-count">{item.count}</span>
                      )}
                    </span>
                    <span className="admin-nav-sub">{item.sub}</span>
                  </span>
                </button>
              ))}
            </div>
          ))}
        </nav>

        <button className="admin-logout-btn" onClick={handleLogout}><LogOut size={16} /> Sign Out</button>
      </aside>

      {/* Main */}
      <main className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-brand-mobile">
            <button
              type="button"
              className="admin-menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
            >
              <Menu size={20} />
            </button>
            <img src="/image/logo.png" alt="Healthify Haat" className="admin-mobile-logo" />
            <span className="admin-mobile-title">Console</span>
          </div>
          <div className="admin-topbar-actions">
            <button type="button" className="admin-topbar-refresh-btn" onClick={loadAll} title="Refresh Data">
              <RefreshCw size={15} />
              <span>Refresh</span>
            </button>
            <Link to="/shop" className="admin-topbar-shop-btn">🌿 Storefront</Link>
            <button id="admin-topbar-logout" className="admin-topbar-logout-btn" onClick={handleLogout} title="Log Out">
              <LogOut size={16} />
              <span>Log Out</span>
            </button>
          </div>
        </header>

        {/* Dashboard */}
        {tab === 'dashboard' && dashboard && (
          <div>
            <h1 className="admin-page-title">Dashboard</h1>
            <div className="stat-cards">
              <StatCard icon={<Users size={24} />} label="Customers" value={dashboard.stats.users} color="#1d5624" />
              <StatCard icon={<Package size={24} />} label="Products" value={dashboard.stats.products} color="#c65f29" />
              <StatCard icon={<ShoppingBag size={24} />} label="Orders" value={dashboard.stats.orders} color="#7c3aed" />
              <StatCard icon={<Leaf size={24} />} label="Sellers & Farmers" value={dashboard.stats.farmers} color="#0891b2" />
            </div>
            <div className="revenue-card">
              <div>
                <h3>Confirmed Revenue</h3>
                <div className="revenue-amount">₹{dashboard.revenue.toLocaleString()}</div>
              </div>
              <div className="admin-quick-actions">
                <button type="button" className="admin-quick-btn" onClick={() => setProductModal({})}>
                  <Plus size={15} /> Product
                </button>
                <button type="button" className="admin-quick-btn" onClick={() => setSellerModal({})}>
                  <Plus size={15} /> Seller
                </button>
                <button type="button" className="admin-quick-btn" onClick={() => setCategoryModal({})}>
                  <Plus size={15} /> Category
                </button>
                <button type="button" className="admin-quick-btn" onClick={() => setMediaModal({})}>
                  <Plus size={15} /> Banner
                </button>
              </div>
            </div>
            <h2 className="admin-section-title">Recent Orders</h2>
            <OrdersTable orders={dashboard.recentOrders} onRefresh={loadAll} authFetch={authFetch} />
          </div>
        )}

        {/* Products (E-Commerce Visual Catalog CRUD) */}
        {tab === 'products' && (
          <div>
            <div className="admin-tab-header">
              <h1 className="admin-page-title">Product Catalog ({products.length})</h1>
              <div className="admin-tab-controls">
                <div className="admin-search-box">
                  <Search size={15} />
                  <input
                    type="text"
                    placeholder="Search products, IDs, sellers..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                  />
                </div>
                <button id="add-product-btn" className="admin-add-btn" onClick={() => setProductModal({})}>
                  <Plus size={16} /> Add Product
                </button>
              </div>
            </div>

            <div className="admin-filter-pills">
              <button
                type="button"
                className={`admin-filter-pill ${productCatFilter === 'all' ? 'active' : ''}`}
                onClick={() => setProductCatFilter('all')}
              >
                All ({products.length})
              </button>
              {categories.filter(c => c.slug !== 'all').map(c => (
                <button
                  key={c.slug}
                  type="button"
                  className={`admin-filter-pill ${productCatFilter === c.slug ? 'active' : ''}`}
                  onClick={() => setProductCatFilter(c.slug)}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="admin-ecom-grid">
              {products
                .filter(p => productCatFilter === 'all' || p.category === productCatFilter)
                .filter(p => !searchQuery.trim() || `${p.name} ${p.productId} ${p.category} ${p.farmer?.name || ''} ${p.farmer?.brandName || ''}`.toLowerCase().includes(searchQuery.toLowerCase()))
                .map(p => {
                  const stockQty = p.stock?.quantity ?? 0;
                  const stockClass = stockQty === 0 ? 'out' : stockQty <= 10 ? 'low' : 'in';
                  const stockLabel = stockQty === 0 ? 'Out of Stock' : `${stockQty} ${p.stock?.unit || ''} in stock`;
                  return (
                    <div key={p.productId} id={`row-product-${p.productId}`} className="admin-ecom-card">
                      <div className="admin-ecom-img-wrap">
                        <img
                          src={p.images?.[0] || '/image/sharbati-wheat.jpg'}
                          alt={p.name}
                          onError={(e) => { e.currentTarget.src = '/image/sharbati-wheat.jpg'; }}
                        />
                        <span className="admin-ecom-cat-badge">{p.category}</span>
                        {p.isOrganic && <span className="admin-ecom-org-badge">Organic</span>}
                      </div>
                      <div className="admin-ecom-body">
                        <div className="admin-ecom-id-row">
                          <code className="id-code">{p.productId}</code>
                          <span className={`admin-stock-badge ${stockClass}`}>{stockLabel}</span>
                        </div>
                        <h3 className="admin-ecom-title">
                          <Link to={`/shop/product/${p.productId}`}>{p.name}</Link>
                        </h3>
                        <div className="admin-ecom-price-row">
                          <span className="admin-ecom-price">₹{p.price.selling}<small>/{p.price.unit}</small></span>
                          {p.price.mrp > p.price.selling && (
                            <span className="admin-ecom-mrp">₹{p.price.mrp}</span>
                          )}
                        </div>
                        <div className="admin-ecom-seller">
                          Seller: <strong>{p.farmer?.brandName || p.farmer?.name || '—'}</strong>
                        </div>
                        <div className="admin-actions-cell" style={{ marginTop: 'auto', paddingTop: '0.6rem' }}>
                          <button type="button" className="admin-edit-btn" onClick={() => setProductModal(p)}>
                            <Edit2 size={13} /> Edit
                          </button>
                          <button type="button" className="admin-delete-btn" onClick={() => handleDeleteProduct(p.productId)}>
                            <Trash2 size={13} /> Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* Categories (E-Commerce Visual Grid CRUD) */}
        {tab === 'categories' && (
          <div>
            <div className="admin-tab-header">
              <h1 className="admin-page-title">Product Categories ({categories.length})</h1>
              <button className="admin-add-btn" onClick={() => setCategoryModal({})}>
                <Plus size={16} /> Add Category
              </button>
            </div>
            <div className="admin-media-grid">
              {categories.map(cat => (
                <div key={cat._id} className="admin-media-card">
                  <div className="admin-media-img-wrap">
                    <img src={cat.image || '/image/hero-v-shape.jpg'} alt={cat.label} />
                    <span className={`status-pill ${cat.isActive ? 'active' : 'inactive'} admin-media-status`}>
                      {cat.isActive ? 'Active' : 'Hidden'}
                    </span>
                  </div>
                  <div className="admin-media-body">
                    <div className="admin-ecom-id-row">
                      <code className="id-code">{cat.slug}</code>
                      <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>Order #{cat.order}</span>
                    </div>
                    <h3 className="admin-ecom-title" style={{ marginTop: '0.35rem' }}>{cat.label}</h3>
                    <div className="admin-actions-cell" style={{ marginTop: '0.75rem' }}>
                      <button type="button" className="admin-edit-btn" onClick={() => setCategoryModal(cat)}>
                        <Edit2 size={13} /> Edit
                      </button>
                      <button type="button" className="admin-delete-btn" onClick={() => handleDeleteCategory(cat)}>
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* About Sellers / Farmers (E-Commerce Seller Profile Cards CRUD) */}
        {tab === 'farmers' && (
          <div>
            <div className="admin-tab-header">
              <h1 className="admin-page-title">Sellers &amp; Farmers ({farmers.length})</h1>
              <button id="add-farmer-btn" className="admin-add-btn" onClick={() => setSellerModal({})}>
                <Plus size={16} /> Add Seller Profile
              </button>
            </div>
            <div className="admin-seller-grid">
              {farmers.map(f => (
                <div key={f.farmerId} id={`row-farmer-${f.farmerId}`} className="admin-seller-card">
                  <div className="admin-seller-top">
                    {f.photo ? (
                      <img src={f.photo} alt={f.name} className="admin-seller-avatar" />
                    ) : (
                      <div className="admin-seller-avatar admin-seller-avatar-ph">
                        {f.name?.charAt(0)}
                      </div>
                    )}
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <h3 className="admin-ecom-title" style={{ margin: 0 }}>{f.brandName || f.name}</h3>
                      {f.brandName && <div style={{ fontSize: '0.8rem', color: '#4b5563' }}>Owner: {f.name}</div>}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.35rem' }}>
                        <code className="id-code">{f.farmerId}</code>
                        {f.chemicalFreeYear && <span className="status-pill active">Since {f.chemicalFreeYear}</span>}
                      </div>
                    </div>
                  </div>
                  {f.awards && <div className="admin-seller-award">🏆 {f.awards}</div>}
                  {f.productsList && (
                    <div className="admin-seller-meta"><strong>Products:</strong> {f.productsList}</div>
                  )}
                  <div className="admin-seller-meta">
                    <strong>Address:</strong> {f.fullAddress || [f.village, f.district, f.state].filter(Boolean).join(', ') || '—'}
                  </div>
                  {f.productPhotos?.filter(Boolean).length > 0 && (
                    <div className="admin-seller-thumbs">
                      {f.productPhotos.filter(Boolean).slice(0, 4).map((url, idx) => (
                        <img key={idx} src={url} alt="" />
                      ))}
                    </div>
                  )}
                  <div className="admin-actions-cell" style={{ marginTop: 'auto', paddingTop: '0.6rem' }}>
                    <button type="button" className="admin-edit-btn" onClick={() => setSellerModal(f)}>
                      <Edit2 size={13} /> Edit Profile
                    </button>
                    <button type="button" className="admin-delete-btn" onClick={() => handleDeleteSeller(f.farmerId)}>
                      <Trash2 size={13} /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Site Banners & Photos (E-Commerce Media Grid CRUD) */}
        {tab === 'media' && (
          <div>
            <div className="admin-tab-header">
              <h1 className="admin-page-title">Website Banners &amp; Photos ({mediaItems.length})</h1>
              <button className="admin-add-btn" onClick={() => setMediaModal({})}>
                <Plus size={16} /> Add Banner / Photo
              </button>
            </div>
            <div className="admin-media-grid">
              {mediaItems.map(item => (
                <div key={item._id} className="admin-media-card">
                  <div className="admin-media-img-wrap">
                    <img src={item.imageUrl} alt={item.title} />
                    <span className={`status-pill ${item.isActive ? 'active' : 'inactive'} admin-media-status`}>
                      {item.isActive ? 'Active' : 'Hidden'}
                    </span>
                  </div>
                  <div className="admin-media-body">
                    <div className="admin-ecom-id-row">
                      <code className="id-code">{item.key}</code>
                      <span className="admin-ecom-cat-badge" style={{ position: 'static' }}>{item.section}</span>
                    </div>
                    <h3 className="admin-ecom-title" style={{ marginTop: '0.35rem' }}>{item.title}</h3>
                    <div className="admin-actions-cell" style={{ marginTop: '0.75rem' }}>
                      <button type="button" className="admin-edit-btn" onClick={() => setMediaModal(item)}>
                        <Edit2 size={13} /> Edit
                      </button>
                      <button type="button" className="admin-delete-btn" onClick={() => handleDeleteMedia(item)}>
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Orders (with Status Pipeline Filter) */}
        {tab === 'orders' && (
          <div>
            <h1 className="admin-page-title">All Orders ({orders.length})</h1>
            <div className="admin-filter-pills">
              {['all', ...STATUS_OPTIONS].map(st => {
                const cnt = st === 'all' ? orders.length : orders.filter(o => o.status === st).length;
                return (
                  <button
                    key={st}
                    type="button"
                    className={`admin-filter-pill ${orderStatusFilter === st ? 'active' : ''}`}
                    onClick={() => setOrderStatusFilter(st)}
                  >
                    {st.charAt(0).toUpperCase() + st.slice(1)} ({cnt})
                  </button>
                );
              })}
            </div>
            <OrdersTable
              orders={orderStatusFilter === 'all' ? orders : orders.filter(o => o.status === orderStatusFilter)}
              onRefresh={loadAll}
              authFetch={authFetch}
            />
          </div>
        )}
      </main>

      {/* Product Add/Edit Modal */}
      {productModal && (
        <ProductFormModal
          initial={productModal}
          farmers={farmers}
          categories={categories}
          authFetch={authFetch}
          onClose={() => setProductModal(null)}
          onSuccess={() => { setProductModal(null); loadAll(); }}
        />
      )}

      {/* Seller Profile Add/Edit Modal */}
      {sellerModal && (
        <SellerFormModal
          initial={sellerModal}
          authFetch={authFetch}
          onClose={() => setSellerModal(null)}
          onSuccess={() => { setSellerModal(null); loadAll(); }}
        />
      )}

      {/* Category Add/Edit Modal */}
      {categoryModal && (
        <CategoryFormModal
          initial={categoryModal}
          authFetch={authFetch}
          onClose={() => setCategoryModal(null)}
          onSuccess={() => { setCategoryModal(null); loadAll(); }}
        />
      )}

      {/* Media / Banner Add/Edit Modal */}
      {mediaModal && (
        <MediaFormModal
          initial={mediaModal}
          authFetch={authFetch}
          onClose={() => setMediaModal(null)}
          onSuccess={() => { setMediaModal(null); loadAll(); }}
        />
      )}
    </div>
  );
};

// ── Sub-Components ────────────────────────────────────────────
const StatCard = ({ icon, label, value, color }) => (
  <div className="stat-card">
    <div className="stat-icon" style={{ background: color + '15', color }}>{icon}</div>
    <div className="stat-value">{value}</div>
    <div className="stat-label">{label}</div>
  </div>
);

const STATUS_OPTIONS = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

const OrdersTable = ({ orders, onRefresh, authFetch }) => {
  const [updating, setUpdating] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdating(orderId);
    await authFetch(`/admin/orders/${orderId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status: newStatus })
    });
    setUpdating(null);
    onRefresh();
  };

  if (!orders?.length) return <p style={{ color: '#6b7280', padding: '1rem 0' }}>No orders yet.</p>;

  return (
    <>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Update Status</th></tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.orderId} id={`row-order-${o.orderId}`}>
                <td>
                  <button
                    onClick={() => setSelectedOrder(o)}
                    className="id-code"
                    style={{ background: '#e0f2fe', color: '#0369a1', border: 'none', cursor: 'pointer', fontWeight: 700, padding: '0.2rem 0.5rem', borderRadius: 4 }}
                    title="Click to view full details"
                  >
                    {o.orderId} 👁️
                  </button>
                </td>
                <td>{o.customer?.name || o.shippingAddress?.name || '—'}</td>
                <td>{o.items?.length} items</td>
                <td>₹{o.pricing?.totalAmount}</td>
                <td><span className={`order-status-pill ${o.status}`}>{o.status}</span></td>
                <td>
                  <select
                    className="status-select"
                    value={o.status}
                    disabled={updating === o.orderId}
                    onChange={e => handleStatusChange(o.orderId, e.target.value)}
                  >
                    {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="modal-card modal-card-wide" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 style={{ margin: 0 }}>Order Details: {selectedOrder.orderId}</h2>
              <button onClick={() => setSelectedOrder(null)} style={{ background: 'none', border: 'none', fontSize: '1.25rem', cursor: 'pointer' }}>✕</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.25rem', background: '#f8fafc', padding: '1rem', borderRadius: 8 }}>
              <div>
                <h4 style={{ margin: '0 0 0.4rem', color: '#475569', fontSize: '0.8rem', textTransform: 'uppercase' }}>Customer Info</h4>
                <p style={{ margin: '0.2rem 0', fontWeight: 600 }}>{selectedOrder.customer?.name || selectedOrder.shippingAddress?.name}</p>
                <p style={{ margin: '0.2rem 0', fontSize: '0.9rem', color: '#334155' }}>📞 {selectedOrder.customer?.phone || selectedOrder.shippingAddress?.phone}</p>
                {selectedOrder.customer?.email && <p style={{ margin: '0.2rem 0', fontSize: '0.9rem', color: '#334155' }}>✉️ {selectedOrder.customer.email}</p>}
              </div>
              <div>
                <h4 style={{ margin: '0 0 0.4rem', color: '#475569', fontSize: '0.8rem', textTransform: 'uppercase' }}>Shipping Address</h4>
                <p style={{ margin: '0.2rem 0', fontSize: '0.9rem' }}>{selectedOrder.shippingAddress?.street || 'No street provided'}</p>
                <p style={{ margin: '0.2rem 0', fontSize: '0.9rem' }}>
                  {selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.state} {selectedOrder.shippingAddress?.pincode}
                </p>
                {selectedOrder.notes && <p style={{ margin: '0.4rem 0 0', fontSize: '0.85rem', color: '#b45309' }}>Note: {selectedOrder.notes}</p>}
              </div>
            </div>
            <h4 style={{ margin: '0 0 0.5rem', color: '#475569', fontSize: '0.85rem', textTransform: 'uppercase' }}>Items Ordered</h4>
            <div style={{ overflowX: 'auto' }}>
              <table className="admin-table" style={{ marginBottom: '1rem' }}>
                <thead>
                  <tr><th>Product</th><th>Price</th><th>Qty</th><th>Subtotal</th></tr>
                </thead>
                <tbody>
                  {selectedOrder.items?.map((item, idx) => (
                    <tr key={idx}>
                      <td>{item.name}</td>
                      <td>₹{item.price}/{item.unit}</td>
                      <td>{item.quantity}</td>
                      <td>₹{item.subtotal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #e2e8f0', paddingTop: '1rem', fontWeight: 700 }}>
              <span>Payment: {selectedOrder.paymentMethod?.toUpperCase()} ({selectedOrder.paymentStatus})</span>
              <span style={{ fontSize: '1.1rem', color: '#1d5624' }}>Total: ₹{selectedOrder.pricing?.totalAmount}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// ── Product Add / Edit Modal ──────────────────────────────────
const ProductFormModal = ({ initial, farmers, categories, authFetch, onClose, onSuccess }) => {
  const isEdit = Boolean(initial?.productId);
  const categoryOptions = categories.filter(c => c.slug !== 'all').map(c => ({ slug: c.slug, label: c.label }));
  const fallbackCats = ['grains', 'pulses', 'spices', 'oils', 'dairy', 'dry-fruits', 'herbal', 'other'];
  const effectiveCats = categoryOptions.length > 0 ? categoryOptions : fallbackCats.map(c => ({ slug: c, label: c }));

  const existingImgs = initial?.images || [];
  const [form, setForm] = useState({
    name: initial?.name || '',
    description: initial?.description || '',
    category: initial?.category || effectiveCats[0]?.slug || 'grains',
    farmerId: initial?.farmer?.farmerId || farmers[0]?.farmerId || '',
    'price.mrp': initial?.price?.mrp ?? '',
    'price.selling': initial?.price?.selling ?? '',
    'price.unit': initial?.price?.unit || 'kg',
    'stock.quantity': initial?.stock?.quantity ?? '',
    images: [existingImgs[0] || '', existingImgs[1] || '', existingImgs[2] || '', existingImgs[3] || ''],
    isOrganic: Boolean(initial?.isOrganic),
    isFeatured: Boolean(initial?.isFeatured)
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const updateImageAt = (index, value) => {
    const next = [...form.images];
    next[index] = value;
    setForm({ ...form, images: next });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    const body = {
      name: form.name,
      description: form.description,
      category: form.category,
      farmerId: form.farmerId,
      isOrganic: form.isOrganic,
      isFeatured: form.isFeatured,
      images: form.images.map(url => url.trim()).filter(Boolean),
      price: { mrp: Number(form['price.mrp']), selling: Number(form['price.selling']), unit: form['price.unit'] },
      stock: { quantity: Number(form['stock.quantity']), unit: form['price.unit'] }
    };
    const url = isEdit ? `/products/${initial.productId}` : '/products';
    const method = isEdit ? 'PATCH' : 'POST';
    const res = await authFetch(url, { method, body: JSON.stringify(body) });
    if (res.success) onSuccess();
    else setError(res.message || 'Failed to save product.');
    setLoading(false);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card modal-card-wide">
        <h2>{isEdit ? `Edit Product (${initial.productId})` : 'Add New Product'}</h2>
        {error && <div className="modal-error">{error}</div>}
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="modal-field">
            <label htmlFor="ap-name">Product Name *</label>
            <input id="ap-name" required placeholder="Product Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="modal-field">
            <label htmlFor="ap-desc">Product Description *</label>
            <textarea id="ap-desc" required placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="modal-row">
            <div className="modal-field">
              <label htmlFor="ap-category">Category *</label>
              <select id="ap-category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                {effectiveCats.map(c => <option key={c.slug} value={c.slug}>{c.label}</option>)}
              </select>
            </div>
            <div className="modal-field">
              <label htmlFor="ap-farmer">Seller / Farmer *</label>
              <select id="ap-farmer" value={form.farmerId} onChange={e => setForm({ ...form, farmerId: e.target.value })}>
                {farmers.map(f => <option key={f.farmerId} value={f.farmerId}>{f.brandName ? `${f.brandName} — ${f.name}` : f.name}</option>)}
              </select>
            </div>
          </div>
          <div className="modal-row">
            <div className="modal-field">
              <label htmlFor="ap-mrp">MRP (₹) *</label>
              <input id="ap-mrp" type="number" required placeholder="MRP (₹)" value={form['price.mrp']} onChange={e => setForm({ ...form, 'price.mrp': e.target.value })} />
            </div>
            <div className="modal-field">
              <label htmlFor="ap-selling">Selling Price (₹) *</label>
              <input id="ap-selling" type="number" required placeholder="Selling Price (₹)" value={form['price.selling']} onChange={e => setForm({ ...form, 'price.selling': e.target.value })} />
            </div>
            <div className="modal-field">
              <label htmlFor="ap-unit">Unit *</label>
              <select id="ap-unit" value={form['price.unit']} onChange={e => setForm({ ...form, 'price.unit': e.target.value })}>
                {['kg', 'g', 'litre', 'ml', 'piece', 'dozen', 'packet'].map(u => <option key={u}>{u}</option>)}
              </select>
            </div>
          </div>
          <div className="modal-field">
            <label htmlFor="ap-stock">Stock Quantity * (0 = Out of Stock)</label>
            <input id="ap-stock" type="number" required placeholder="Stock Quantity" value={form['stock.quantity']} onChange={e => setForm({ ...form, 'stock.quantity': e.target.value })} />
          </div>
          <div className="modal-field-label">Product Images (4 Amazon-style Gallery Photos)</div>
          <div className="modal-row">
            <ImageUploader label="Image 1 (Main)" value={form.images[0]} onChange={val => updateImageAt(0, val)} folder="healthify-haat/products" />
            <ImageUploader label="Image 2" value={form.images[1]} onChange={val => updateImageAt(1, val)} folder="healthify-haat/products" />
          </div>
          <div className="modal-row">
            <ImageUploader label="Image 3" value={form.images[2]} onChange={val => updateImageAt(2, val)} folder="healthify-haat/products" />
            <ImageUploader label="Image 4" value={form.images[3]} onChange={val => updateImageAt(3, val)} folder="healthify-haat/products" />
          </div>
          <div className="modal-checks">
            <label><input type="checkbox" id="ap-organic" checked={form.isOrganic} onChange={e => setForm({ ...form, isOrganic: e.target.checked })} /> Organic</label>
            <label><input type="checkbox" id="ap-featured" checked={form.isFeatured} onChange={e => setForm({ ...form, isFeatured: e.target.checked })} /> Featured</label>
          </div>
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="modal-cancel-btn">Cancel</button>
            <button type="submit" id="ap-submit" className="modal-submit-btn" disabled={loading}>{loading ? 'Saving...' : (isEdit ? 'Save Changes' : 'Create Product')}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ── Seller / Farmer Profile Add & Edit Modal (Matches Spreadsheet Columns) ──
const SellerFormModal = ({ initial, authFetch, onClose, onSuccess }) => {
  const isEdit = Boolean(initial?.farmerId);
  const existingPhotos = initial?.productPhotos || [];
  const [form, setForm] = useState({
    farmerId: initial?.farmerId || '',
    name: initial?.name || '',
    brandName: initial?.brandName || '',
    productsList: initial?.productsList || '',
    fullAddress: initial?.fullAddress || '',
    awards: initial?.awards || '',
    chemicalFreeYear: initial?.chemicalFreeYear || '',
    chemicalFreeBaseYears: initial?.chemicalFreeBaseYears ?? (Number(initial?.chemicalFreeYear) || 1),
    chemicalFreeStartDate: initial?.chemicalFreeStartDate
      ? String(initial.chemicalFreeStartDate).slice(0, 10)
      : new Date().toISOString().slice(0, 10),
    phone: initial?.phone || '',
    village: initial?.village || '',
    district: initial?.district || '',
    state: initial?.state || 'Gujarat',
    farmingType: initial?.farmingType || 'organic',
    bio: initial?.bio || '',
    photo: initial?.photo || '',
    productPhotos: [existingPhotos[0] || '', existingPhotos[1] || '', existingPhotos[2] || '', existingPhotos[3] || '']
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const updateProductPhotoAt = (idx, value) => {
    const next = [...form.productPhotos];
    next[idx] = value;
    setForm({ ...form, productPhotos: next });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    const payload = {
      ...form,
      productPhotos: form.productPhotos.map(p => p.trim()).filter(Boolean)
    };
    const url = isEdit ? `/farmers/${initial.farmerId}` : '/farmers';
    const method = isEdit ? 'PATCH' : 'POST';
    const res = await authFetch(url, { method, body: JSON.stringify(payload) });
    if (res.success) onSuccess();
    else setError(res.message || 'Failed to save seller profile.');
    setLoading(false);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card modal-card-wide">
        <h2>{isEdit ? `Edit Seller Profile (${initial.farmerId})` : 'Add Seller / Farmer Profile'}</h2>
        {error && <div className="modal-error">{error}</div>}
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="modal-row">
            <div className="modal-field">
              <label>Unique Seller ID</label>
              <input placeholder="Auto-generated if blank" value={form.farmerId} disabled={isEdit} onChange={e => setForm({ ...form, farmerId: e.target.value })} />
            </div>
            <div className="modal-field">
              <label htmlFor="af-name">Owner Name *</label>
              <input id="af-name" required placeholder="Owner Name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
          </div>
          <div className="modal-row">
            <div className="modal-field">
              <label>Brand Name (optional)</label>
              <input placeholder="e.g. Mehendi by Pooja" value={form.brandName} onChange={e => setForm({ ...form, brandName: e.target.value })} />
            </div>
            <div className="modal-field">
              <label htmlFor="af-phone">Phone Number</label>
              <input id="af-phone" placeholder="10-digit mobile" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>
          </div>
          <div className="modal-field">
            <label>Products List</label>
            <input placeholder="e.g. Deshi Cow's Ghee, Bio-enzyme, Chyavanprash" value={form.productsList} onChange={e => setForm({ ...form, productsList: e.target.value })} />
          </div>
          <div className="modal-field">
            <label>Full Address</label>
            <input placeholder="Full Address" value={form.fullAddress} onChange={e => setForm({ ...form, fullAddress: e.target.value })} />
          </div>
          <div className="modal-row">
            <div className="modal-field">
              <label>Awards / Recognition (optional)</label>
              <input placeholder="e.g. 1000+ Satisfied Customers" value={form.awards} onChange={e => setForm({ ...form, awards: e.target.value })} />
            </div>
            <div className="modal-field">
              <label>Chemical-Free Years (Base)</label>
              <input type="number" min="0" placeholder="e.g. 1" value={form.chemicalFreeBaseYears} onChange={e => setForm({ ...form, chemicalFreeBaseYears: Number(e.target.value), chemicalFreeYear: String(e.target.value) })} />
            </div>
            <div className="modal-field">
              <label>Portal Registration / Start Date (Auto +1/yr)</label>
              <input type="date" value={form.chemicalFreeStartDate} onChange={e => setForm({ ...form, chemicalFreeStartDate: e.target.value })} />
            </div>
          </div>
          <div className="modal-row">
            <div className="modal-field">
              <label htmlFor="af-village">Village / City</label>
              <input id="af-village" placeholder="Village / City" value={form.village} onChange={e => setForm({ ...form, village: e.target.value })} />
            </div>
            <div className="modal-field">
              <label htmlFor="af-district">District</label>
              <input id="af-district" placeholder="District" value={form.district} onChange={e => setForm({ ...form, district: e.target.value })} />
            </div>
            <div className="modal-field">
              <label htmlFor="af-state">State</label>
              <input id="af-state" placeholder="State" value={form.state} onChange={e => setForm({ ...form, state: e.target.value })} />
            </div>
          </div>
          <div className="modal-field">
            <label htmlFor="af-farming">Farming / Production Type</label>
            <select id="af-farming" value={form.farmingType} onChange={e => setForm({ ...form, farmingType: e.target.value })}>
              <option value="organic">Organic</option>
              <option value="natural">Natural</option>
              <option value="conventional">Conventional</option>
            </select>
          </div>
          <div className="modal-field">
            <label htmlFor="af-bio">Short Introduction / Seller Story</label>
            <textarea
              id="af-bio"
              rows="4"
              placeholder="Short Introduction / Seller Story (ટૂંકમાં પરિચય)"
              value={form.bio}
              onChange={e => setForm({ ...form, bio: e.target.value })}
            />
          </div>
          <ImageUploader label="Owner Photo" value={form.photo} onChange={val => setForm({ ...form, photo: val })} folder="healthify-haat/sellers" />
          <div className="modal-field-label">Seller Product Photos (Min. 4 Photos from Device)</div>
          <div className="modal-row">
            <ImageUploader label="Product Photo 1" value={form.productPhotos[0]} onChange={val => updateProductPhotoAt(0, val)} folder="healthify-haat/sellers" />
            <ImageUploader label="Product Photo 2" value={form.productPhotos[1]} onChange={val => updateProductPhotoAt(1, val)} folder="healthify-haat/sellers" />
          </div>
          <div className="modal-row">
            <ImageUploader label="Product Photo 3" value={form.productPhotos[2]} onChange={val => updateProductPhotoAt(2, val)} folder="healthify-haat/sellers" />
            <ImageUploader label="Product Photo 4" value={form.productPhotos[3]} onChange={val => updateProductPhotoAt(3, val)} folder="healthify-haat/sellers" />
          </div>
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="modal-cancel-btn">Cancel</button>
            <button type="submit" id="af-submit" className="modal-submit-btn" disabled={loading}>
              {loading ? 'Saving...' : (isEdit ? 'Save Profile' : 'Add Seller Profile')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ── Category Add / Edit Modal ─────────────────────────────────
const CategoryFormModal = ({ initial, authFetch, onClose, onSuccess }) => {
  const isEdit = Boolean(initial?._id);
  const [form, setForm] = useState({
    label: initial?.label || '',
    slug: initial?.slug || '',
    image: initial?.image || '/image/hero-v-shape.jpg',
    order: initial?.order ?? 0,
    isActive: initial?.isActive !== false
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    const url = isEdit ? `/categories/${initial._id}` : '/categories';
    const method = isEdit ? 'PATCH' : 'POST';
    const res = await authFetch(url, { method, body: JSON.stringify(form) });
    if (res.success) onSuccess();
    else setError(res.message || 'Failed to save category.');
    setLoading(false);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2>{isEdit ? 'Edit Category' : 'Add Product Category'}</h2>
        {error && <div className="modal-error">{error}</div>}
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="modal-field">
            <label>Category Name *</label>
            <input required placeholder="Category Name (e.g. Millets)" value={form.label} onChange={e => setForm({ ...form, label: e.target.value })} />
          </div>
          <div className="modal-field">
            <label>Category Slug (auto if blank)</label>
            <input placeholder="Slug (e.g. millets)" value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} />
          </div>
          <ImageUploader label="Category Banner Photo" value={form.image} onChange={val => setForm({ ...form, image: val })} folder="healthify-haat/categories" />
          <div className="modal-field">
            <label>Sort Order</label>
            <input type="number" placeholder="Sort Order" value={form.order} onChange={e => setForm({ ...form, order: Number(e.target.value) })} />
          </div>
          <div className="modal-checks">
            <label><input type="checkbox" checked={form.isActive} onChange={e => setForm({ ...form, isActive: e.target.checked })} /> Active on Shop</label>
          </div>
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="modal-cancel-btn">Cancel</button>
            <button type="submit" className="modal-submit-btn" disabled={loading}>{loading ? 'Saving...' : 'Save Category'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ── Website Banner / Photo Add & Edit Modal ───────────────────
const MediaFormModal = ({ initial, authFetch, onClose, onSuccess }) => {
  const isEdit = Boolean(initial?._id);
  const [form, setForm] = useState({
    key: initial?.key || '',
    title: initial?.title || '',
    section: initial?.section || 'shop',
    imageUrl: initial?.imageUrl || '',
    linkUrl: initial?.linkUrl || '',
    isActive: initial?.isActive !== false
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    const url = isEdit ? `/media/${initial._id}` : '/media';
    const method = isEdit ? 'PATCH' : 'POST';
    const res = await authFetch(url, { method, body: JSON.stringify(form) });
    if (res.success) onSuccess();
    else setError(res.message || 'Failed to save banner/photo.');
    setLoading(false);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2>{isEdit ? 'Edit Banner / Photo' : 'Add Website Banner / Photo'}</h2>
        {error && <div className="modal-error">{error}</div>}
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="modal-field">
            <label>Banner Key *</label>
            <input required placeholder="Unique Key (e.g. shop_hero_banner)" value={form.key} disabled={isEdit} onChange={e => setForm({ ...form, key: e.target.value })} />
          </div>
          <div className="modal-field">
            <label>Banner Title *</label>
            <input required placeholder="Title (e.g. Shop Top Banner)" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
          </div>
          <div className="modal-field">
            <label>Website Section</label>
            <select value={form.section} onChange={e => setForm({ ...form, section: e.target.value })}>
              <option value="home">Home</option>
              <option value="shop">Shop</option>
              <option value="about">About Us</option>
              <option value="contact">Contact</option>
              <option value="promo">Promo Popup</option>
              <option value="product-banner">Product Banner</option>
            </select>
          </div>
          <ImageUploader label="Banner / Website Photo *" value={form.imageUrl} onChange={val => setForm({ ...form, imageUrl: val })} folder="healthify-haat/banners" />
          <div className="modal-field">
            <label>Redirect Link URL (optional)</label>
            <input placeholder="Optional Link URL (e.g. /shop)" value={form.linkUrl} onChange={e => setForm({ ...form, linkUrl: e.target.value })} />
          </div>
          <div className="modal-checks">
            <label><input type="checkbox" checked={form.isActive} onChange={e => setForm({ ...form, isActive: e.target.checked })} /> Active</label>
          </div>
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="modal-cancel-btn">Cancel</button>
            <button type="submit" className="modal-submit-btn" disabled={loading}>{loading ? 'Saving...' : 'Save Photo'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Admin;
