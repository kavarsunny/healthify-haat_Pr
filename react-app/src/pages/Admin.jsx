import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Package, Users, ShoppingBag, Leaf, Plus, LogOut,
  BarChart2, Edit2, Trash2, Grid, Image as ImageIcon, Search, RefreshCw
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

  const navTabs = [
    { key: 'dashboard', icon: <BarChart2 size={18} />, label: 'Dashboard' },
    { key: 'products', icon: <Package size={18} />, label: 'Products' },
    { key: 'categories', icon: <Grid size={18} />, label: 'Categories' },
    { key: 'farmers', icon: <Leaf size={18} />, label: 'About Sellers' },
    { key: 'media', icon: <ImageIcon size={18} />, label: 'Banners & Photos' },
    { key: 'orders', icon: <ShoppingBag size={18} />, label: 'Orders' },
  ];

  return (
    <div className="admin-page">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-logo-wrap">
          <Link to="/" title="Go to Website">
            <img src="/image/logo.png" alt="Healthify Haat Logo" className="admin-navbar-logo" />
          </Link>
        </div>
        <div className="admin-user-info">
          <div className="admin-avatar">{user?.name?.charAt(0)}</div>
          <div>
            <div className="admin-name">{user?.name}</div>
            <div className="admin-role">👑 Super Admin</div>
          </div>
        </div>
        <nav className="admin-nav">
          {navTabs.map(item => (
            <button
              key={item.key}
              id={`nav-${item.key}`}
              className={`admin-nav-btn ${tab === item.key ? 'active' : ''}`}
              onClick={() => setTab(item.key)}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </nav>
        <button className="admin-logout-btn" onClick={handleLogout}><LogOut size={16} /> Logout</button>
      </aside>

      {/* Main */}
      <main className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-brand-mobile">
            <Link to="/" title="Go to Website">
              <img src="/image/logo.png" alt="Healthify Haat" className="admin-mobile-logo" />
            </Link>
            <span className="admin-mobile-title">Admin Panel</span>
          </div>
          <div className="admin-topbar-actions">
            <button type="button" className="admin-topbar-refresh-btn" onClick={loadAll} title="Refresh Data">
              <RefreshCw size={15} />
              <span>Refresh</span>
            </button>
            <Link to="/shop" className="admin-topbar-shop-btn">🌿 View Shop</Link>
            <button id="admin-topbar-logout" className="admin-topbar-logout-btn" onClick={handleLogout} title="Log Out">
              <LogOut size={16} />
              <span>Log Out</span>
            </button>
          </div>
          <div className="admin-topbar-left">
            <div className="admin-mobile-nav">
              {navTabs.map(item => (
                <button
                  key={item.key}
                  className={`admin-mobile-tab-btn ${tab === item.key ? 'active' : ''}`}
                  onClick={() => setTab(item.key)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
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

        {/* Products (Full CRUD) */}
        {tab === 'products' && (
          <div>
            <div className="admin-tab-header">
              <h1 className="admin-page-title">Products ({products.length})</h1>
              <div className="admin-tab-controls">
                <div className="admin-search-box">
                  <Search size={15} />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                  />
                </div>
                <button id="add-product-btn" className="admin-add-btn" onClick={() => setProductModal({})}>
                  <Plus size={16} /> Add Product
                </button>
              </div>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Photo</th>
                    <th>Product ID</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Seller / Farmer</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products
                    .filter(p => !searchQuery.trim() || `${p.name} ${p.productId} ${p.category} ${p.farmer?.name || ''} ${p.farmer?.brandName || ''}`.toLowerCase().includes(searchQuery.toLowerCase()))
                    .map(p => (
                    <tr key={p.productId} id={`row-product-${p.productId}`}>
                      <td>
                        <img
                          src={p.images?.[0] || '/image/sharbati-wheat.jpg'}
                          alt={p.name}
                          className="admin-thumb-img"
                          onError={(e) => { e.currentTarget.src = '/image/sharbati-wheat.jpg'; }}
                        />
                      </td>
                      <td><code className="id-code">{p.productId}</code></td>
                      <td className="td-name"><Link to={`/shop/product/${p.productId}`}>{p.name}</Link></td>
                      <td>{p.category}</td>
                      <td>₹{p.price.selling}/{p.price.unit}</td>
                      <td>{p.stock?.quantity} {p.stock?.unit}</td>
                      <td>{p.farmer?.brandName ? `${p.farmer.brandName} (${p.farmer.name})` : (p.farmer?.name || '—')}</td>
                      <td>
                        <div className="admin-actions-cell">
                          <button type="button" className="admin-edit-btn" onClick={() => setProductModal(p)}>
                            <Edit2 size={13} /> Edit
                          </button>
                          <button type="button" className="admin-delete-btn" onClick={() => handleDeleteProduct(p.productId)}>
                            <Trash2 size={13} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Categories (Full CRUD) */}
        {tab === 'categories' && (
          <div>
            <div className="admin-tab-header">
              <h1 className="admin-page-title">Product Categories</h1>
              <button className="admin-add-btn" onClick={() => setCategoryModal({})}>
                <Plus size={16} /> Add Category
              </button>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Banner</th>
                    <th>Slug</th>
                    <th>Name</th>
                    <th>Order</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map(cat => (
                    <tr key={cat._id}>
                      <td>
                        <img
                          src={cat.image || '/image/hero-v-shape.jpg'}
                          alt={cat.label}
                          className="admin-banner-preview"
                        />
                      </td>
                      <td><code className="id-code">{cat.slug}</code></td>
                      <td className="td-name">{cat.label}</td>
                      <td>{cat.order}</td>
                      <td>
                        <span className={`status-pill ${cat.isActive ? 'active' : 'inactive'}`}>
                          {cat.isActive ? 'Active' : 'Hidden'}
                        </span>
                      </td>
                      <td>
                        <div className="admin-actions-cell">
                          <button type="button" className="admin-edit-btn" onClick={() => setCategoryModal(cat)}>
                            <Edit2 size={13} /> Edit
                          </button>
                          <button type="button" className="admin-delete-btn" onClick={() => handleDeleteCategory(cat)}>
                            <Trash2 size={13} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* About Sellers / Farmers (Full CRUD with complete profile fields) */}
        {tab === 'farmers' && (
          <div>
            <div className="admin-tab-header">
              <h1 className="admin-page-title">About Sellers &amp; Farmers</h1>
              <button id="add-farmer-btn" className="admin-add-btn" onClick={() => setSellerModal({})}>
                <Plus size={16} /> Add Seller Profile
              </button>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Owner Photo</th>
                    <th>Unique ID</th>
                    <th>Owner Name</th>
                    <th>Brand Name</th>
                    <th>Products List</th>
                    <th>Address</th>
                    <th>Awards / Year</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {farmers.map(f => (
                    <tr key={f.farmerId} id={`row-farmer-${f.farmerId}`}>
                      <td>
                        {f.photo ? (
                          <img src={f.photo} alt={f.name} className="admin-thumb-img" />
                        ) : (
                          <div className="admin-thumb-img" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#1d5624' }}>
                            {f.name?.charAt(0)}
                          </div>
                        )}
                      </td>
                      <td><code className="id-code">{f.farmerId}</code></td>
                      <td className="td-name">{f.name}</td>
                      <td>{f.brandName || '—'}</td>
                      <td style={{ maxWidth: 200 }}>{f.productsList || '—'}</td>
                      <td style={{ maxWidth: 200 }}>{f.fullAddress || [f.village, f.district, f.state].filter(Boolean).join(', ') || '—'}</td>
                      <td>
                        {[f.awards, f.chemicalFreeYear ? `Since ${f.chemicalFreeYear}` : ''].filter(Boolean).join(' • ') || '—'}
                      </td>
                      <td>
                        <div className="admin-actions-cell">
                          <button type="button" className="admin-edit-btn" onClick={() => setSellerModal(f)}>
                            <Edit2 size={13} /> Edit
                          </button>
                          <button type="button" className="admin-delete-btn" onClick={() => handleDeleteSeller(f.farmerId)}>
                            <Trash2 size={13} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Site Banners & Photos (Full CRUD) */}
        {tab === 'media' && (
          <div>
            <div className="admin-tab-header">
              <h1 className="admin-page-title">Website Banners &amp; Photos</h1>
              <button className="admin-add-btn" onClick={() => setMediaModal({})}>
                <Plus size={16} /> Add Banner / Photo
              </button>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Preview</th>
                    <th>Key</th>
                    <th>Title</th>
                    <th>Section</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mediaItems.map(item => (
                    <tr key={item._id}>
                      <td>
                        <img src={item.imageUrl} alt={item.title} className="admin-banner-preview" />
                      </td>
                      <td><code className="id-code">{item.key}</code></td>
                      <td className="td-name">{item.title}</td>
                      <td>{item.section}</td>
                      <td>
                        <span className={`status-pill ${item.isActive ? 'active' : 'inactive'}`}>
                          {item.isActive ? 'Active' : 'Hidden'}
                        </span>
                      </td>
                      <td>
                        <div className="admin-actions-cell">
                          <button type="button" className="admin-edit-btn" onClick={() => setMediaModal(item)}>
                            <Edit2 size={13} /> Edit
                          </button>
                          <button type="button" className="admin-delete-btn" onClick={() => handleDeleteMedia(item)}>
                            <Trash2 size={13} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders */}
        {tab === 'orders' && (
          <div>
            <h1 className="admin-page-title">All Orders</h1>
            <OrdersTable orders={orders} onRefresh={loadAll} authFetch={authFetch} />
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
          <input id="ap-name" required placeholder="Product Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <textarea id="ap-desc" required placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          <div className="modal-row">
            <select id="ap-category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
              {effectiveCats.map(c => <option key={c.slug} value={c.slug}>{c.label}</option>)}
            </select>
            <select id="ap-farmer" value={form.farmerId} onChange={e => setForm({ ...form, farmerId: e.target.value })}>
              {farmers.map(f => <option key={f.farmerId} value={f.farmerId}>{f.brandName ? `${f.brandName} — ${f.name}` : f.name}</option>)}
            </select>
          </div>
          <div className="modal-row">
            <input id="ap-mrp" type="number" required placeholder="MRP (₹)" value={form['price.mrp']} onChange={e => setForm({ ...form, 'price.mrp': e.target.value })} />
            <input id="ap-selling" type="number" required placeholder="Selling Price (₹)" value={form['price.selling']} onChange={e => setForm({ ...form, 'price.selling': e.target.value })} />
            <select id="ap-unit" value={form['price.unit']} onChange={e => setForm({ ...form, 'price.unit': e.target.value })}>
              {['kg', 'g', 'litre', 'ml', 'piece', 'dozen', 'packet'].map(u => <option key={u}>{u}</option>)}
            </select>
          </div>
          <input id="ap-stock" type="number" required placeholder="Stock Quantity" value={form['stock.quantity']} onChange={e => setForm({ ...form, 'stock.quantity': e.target.value })} />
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
            <input placeholder="Unique ID (auto if blank)" value={form.farmerId} disabled={isEdit} onChange={e => setForm({ ...form, farmerId: e.target.value })} />
            <input id="af-name" required placeholder="Owner Name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="modal-row">
            <input placeholder="Brand Name (optional)" value={form.brandName} onChange={e => setForm({ ...form, brandName: e.target.value })} />
            <input id="af-phone" placeholder="Phone Number (10 digits)" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          </div>
          <input placeholder="Products List (e.g. Deshi Cow's Ghee, Bio-enzyme, Chyavanprash)" value={form.productsList} onChange={e => setForm({ ...form, productsList: e.target.value })} />
          <input placeholder="Full Address (e.g. Chanod Colony, Vapi, 396195 - Gujarat)" value={form.fullAddress} onChange={e => setForm({ ...form, fullAddress: e.target.value })} />
          <div className="modal-row">
            <input placeholder="Awards / Recognition (optional)" value={form.awards} onChange={e => setForm({ ...form, awards: e.target.value })} />
            <input placeholder="Chemical-Free Since Year (optional)" value={form.chemicalFreeYear} onChange={e => setForm({ ...form, chemicalFreeYear: e.target.value })} />
          </div>
          <div className="modal-row">
            <input id="af-village" placeholder="Village / City" value={form.village} onChange={e => setForm({ ...form, village: e.target.value })} />
            <input id="af-district" placeholder="District" value={form.district} onChange={e => setForm({ ...form, district: e.target.value })} />
            <input id="af-state" placeholder="State" value={form.state} onChange={e => setForm({ ...form, state: e.target.value })} />
          </div>
          <select id="af-farming" value={form.farmingType} onChange={e => setForm({ ...form, farmingType: e.target.value })}>
            <option value="organic">Organic</option>
            <option value="natural">Natural</option>
            <option value="conventional">Conventional</option>
          </select>
          <textarea
            id="af-bio"
            rows="4"
            placeholder="Short Introduction / Seller Story (ટૂંકમાં પરિચય)"
            value={form.bio}
            onChange={e => setForm({ ...form, bio: e.target.value })}
          />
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
          <input required placeholder="Category Name (e.g. Millets)" value={form.label} onChange={e => setForm({ ...form, label: e.target.value })} />
          <input placeholder="Slug (e.g. millets — auto if blank)" value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} />
          <ImageUploader label="Category Banner Photo" value={form.image} onChange={val => setForm({ ...form, image: val })} folder="healthify-haat/categories" />
          <input type="number" placeholder="Sort Order" value={form.order} onChange={e => setForm({ ...form, order: Number(e.target.value) })} />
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
          <input required placeholder="Unique Key (e.g. shop_hero_banner)" value={form.key} disabled={isEdit} onChange={e => setForm({ ...form, key: e.target.value })} />
          <input required placeholder="Title (e.g. Shop Top Banner)" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
          <select value={form.section} onChange={e => setForm({ ...form, section: e.target.value })}>
            <option value="home">Home</option>
            <option value="shop">Shop</option>
            <option value="about">About Us</option>
            <option value="contact">Contact</option>
            <option value="promo">Promo Popup</option>
            <option value="product-banner">Product Banner</option>
          </select>
          <ImageUploader label="Banner / Website Photo *" value={form.imageUrl} onChange={val => setForm({ ...form, imageUrl: val })} folder="healthify-haat/banners" />
          <input placeholder="Optional Link URL (e.g. /shop)" value={form.linkUrl} onChange={e => setForm({ ...form, linkUrl: e.target.value })} />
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
