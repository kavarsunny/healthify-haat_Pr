import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Package, Users, ShoppingBag, Leaf, Plus, LogOut, BarChart2, Truck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import BrandLoader from '../components/BrandLoader';
import './Admin.css';

const Admin = () => {
  const { user, authFetch, logout } = useAuth();
  const navigate = useNavigate();

  const [tab, setTab] = useState('dashboard');
  const [dashboard, setDashboard] = useState(null);
  const [products, setProducts] = useState([]);
  const [farmers, setFarmers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showAddFarmer, setShowAddFarmer] = useState(false);

  useEffect(() => {
    if (!user || user.role !== 'superuser') { navigate('/login'); return; }
    loadAll();
  }, [user]);

  const loadAll = async () => {
    setLoading(true);
    const [dash, prods, farmsData, ords] = await Promise.all([
      authFetch('/admin/dashboard'),
      authFetch('/products?limit=50'),
      authFetch('/farmers'),
      authFetch('/admin/orders?limit=30')
    ]);
    if (dash.success) setDashboard(dash.data);
    if (prods.success) setProducts(prods.data);
    if (farmsData.success) setFarmers(farmsData.data);
    if (ords.success) setOrders(ords.data);
    setLoading(false);
  };

  const handleLogout = () => { logout(); navigate('/'); };

  if (loading) return <BrandLoader fullScreen label="Loading admin dashboard..." />;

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
          {[
            { key: 'dashboard', icon: <BarChart2 size={18} />, label: 'Dashboard' },
            { key: 'products', icon: <Package size={18} />, label: 'Products' },
            { key: 'farmers', icon: <Leaf size={18} />, label: 'Farmers & Sellers' },
            { key: 'orders', icon: <ShoppingBag size={18} />, label: 'Orders' },
          ].map(item => (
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
        {/* Top bar with quick actions and logout */}
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <div className="admin-mobile-nav">
              {['dashboard', 'products', 'farmers', 'orders'].map(k => (
                <button
                  key={k}
                  className={`admin-mobile-tab-btn ${tab === k ? 'active' : ''}`}
                  onClick={() => setTab(k)}
                >
                  {k.charAt(0).toUpperCase() + k.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="admin-topbar-actions">
            <Link to="/shop" className="admin-topbar-shop-btn">🌿 View Shop</Link>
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
              <StatCard icon={<Leaf size={24} />} label="Farmers & Sellers" value={dashboard.stats.farmers} color="#0891b2" />
            </div>
            <div className="revenue-card">
              <h3>Confirmed Revenue</h3>
              <div className="revenue-amount">₹{dashboard.revenue.toLocaleString()}</div>
            </div>
            <h2 className="admin-section-title">Recent Orders</h2>
            <OrdersTable orders={dashboard.recentOrders} onRefresh={loadAll} authFetch={authFetch} />
          </div>
        )}

        {/* Products */}
        {tab === 'products' && (
          <div>
            <div className="admin-tab-header">
              <h1 className="admin-page-title">Products</h1>
              <button id="add-product-btn" className="admin-add-btn" onClick={() => setShowAddProduct(true)}>
                <Plus size={16} /> Add Product
              </button>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Product ID</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Farmer / Seller</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p.productId} id={`row-product-${p.productId}`}>
                      <td><code className="id-code">{p.productId}</code></td>
                      <td className="td-name"><Link to={`/shop/product/${p.productId}`}>{p.name}</Link></td>
                      <td>{p.category}</td>
                      <td>₹{p.price.selling}/{p.price.unit}</td>
                      <td>{p.stock?.quantity} {p.stock?.unit}</td>
                      <td>{p.farmer?.name || '—'}</td>
                      <td><span className={`status-pill ${p.isActive ? 'active' : 'inactive'}`}>{p.isActive ? 'Active' : 'Inactive'}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Farmers */}
        {tab === 'farmers' && (
          <div>
            <div className="admin-tab-header">
              <h1 className="admin-page-title">Farmers &amp; Sellers</h1>
              <button id="add-farmer-btn" className="admin-add-btn" onClick={() => setShowAddFarmer(true)}>
                <Plus size={16} /> Add Farmer / Seller
              </button>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr><th>ID</th><th>Name</th><th>Location</th><th>Farming Type</th><th>Phone</th></tr>
                </thead>
                <tbody>
                  {farmers.map(f => (
                    <tr key={f.farmerId} id={`row-farmer-${f.farmerId}`}>
                      <td><code className="id-code">{f.farmerId}</code></td>
                      <td>{f.name}</td>
                      <td>{[f.village, f.district, f.state].filter(Boolean).join(', ')}</td>
                      <td><span className={`farming-pill ${f.farmingType}`}>{f.farmingType}</span></td>
                      <td>{f.phone || '—'}</td>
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

      {/* Add Product Modal */}
      {showAddProduct && (
        <AddProductModal
          farmers={farmers}
          authFetch={authFetch}
          onClose={() => setShowAddProduct(false)}
          onSuccess={() => { setShowAddProduct(false); loadAll(); }}
        />
      )}

      {/* Add Farmer Modal */}
      {showAddFarmer && (
        <AddFarmerModal
          authFetch={authFetch}
          onClose={() => setShowAddFarmer(false)}
          onSuccess={() => { setShowAddFarmer(false); loadAll(); }}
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
  const [updatingId, setUpdatingId] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const handleStatusChange = async (orderId, status) => {
    setUpdatingId(orderId);
    const res = await authFetch(`/admin/orders/${orderId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    });
    setUpdatingId(null);
    if (res.success) {
      setToastMsg(`Order ${orderId} updated to "${status.toUpperCase()}".`);
      setTimeout(() => setToastMsg(''), 4000);
      onRefresh();
      if (selectedOrder && selectedOrder.orderId === orderId) {
        setSelectedOrder(prev => ({ ...prev, status }));
      }
    }
  };

  return (
    <>
      {toastMsg && (
        <div className="admin-toast-banner">
          <span>✓</span>
          <span>{toastMsg}</span>
        </div>
      )}
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Items</th>
              <th>Status</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.orderId} id={`row-order-${o.orderId}`}>
                <td><code className="id-code">{o.orderId}</code></td>
                <td>
                  <strong>{o.user?.name || o.user || 'Customer'}</strong>
                  {o.user?.phone && <><br /><small style={{ color: '#6b7280' }}>📞 {o.user.phone}</small></>}
                </td>
                <td><strong>₹{o.totalAmount}</strong></td>
                <td>{o.items?.length || 0} items</td>
                <td>
                  <select
                    id={`status-${o.orderId}`}
                    value={o.status}
                    disabled={updatingId === o.orderId}
                    onChange={e => handleStatusChange(o.orderId, e.target.value)}
                    className={`order-status-select ${o.status}`}
                    title="Change status set for user"
                  >
                    {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td>{new Date(o.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                <td>
                  <button
                    type="button"
                    className="admin-order-detail-btn"
                    onClick={() => setSelectedOrder(o)}
                    title="View full order details"
                  >
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="modal-card" style={{ maxWidth: '640px' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid #f3f4f6', paddingBottom: '0.75rem' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.3rem', color: '#1a1f16' }}>Order {selectedOrder.orderId}</h2>
                <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>Placed on {new Date(selectedOrder.createdAt).toLocaleString('en-IN')}</span>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#6b7280' }}
              >
                ✕
              </button>
            </div>

            {/* Quick Status Bar */}
            <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: '12px', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: '#6b7280', textTransform: 'uppercase', fontWeight: 700 }}>Current User Status</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, textTransform: 'capitalize', color: '#1d5624' }}>
                  {selectedOrder.status}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Update Status:</span>
                <select
                  value={selectedOrder.status}
                  onChange={e => handleStatusChange(selectedOrder.orderId, e.target.value)}
                  className={`order-status-select ${selectedOrder.status}`}
                >
                  {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            {/* Customer Info */}
            <div style={{ marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#1a1f16', marginBottom: '0.5rem' }}>Customer & Delivery Info</h3>
              <div style={{ background: '#fcfcfc', border: '1px solid #e5e7eb', borderRadius: '10px', padding: '0.85rem', fontSize: '0.875rem', lineHeight: 1.6 }}>
                <div><strong>Name:</strong> {selectedOrder.user?.name || 'Customer'}</div>
                {selectedOrder.user?.phone && (
                  <div>
                    <strong>Phone:</strong> {selectedOrder.user.phone}{' '}
                    <a
                      href={`https://wa.me/${selectedOrder.user.phone.replace(/\D/g, '')}?text=Hello%20${encodeURIComponent(selectedOrder.user.name || '')}%2C%20regarding%20your%20Healthify%20Haat%20Order%20${selectedOrder.orderId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#16a34a', fontWeight: 600, marginLeft: '0.5rem', textDecoration: 'none' }}
                    >
                      💬 WhatsApp Customer
                    </a>
                  </div>
                )}
                {selectedOrder.deliveryAddress && (
                  <div style={{ marginTop: '0.4rem' }}>
                    <strong>Address:</strong> {[
                      selectedOrder.deliveryAddress.street,
                      selectedOrder.deliveryAddress.city,
                      selectedOrder.deliveryAddress.state,
                      selectedOrder.deliveryAddress.pincode
                    ].filter(Boolean).join(', ')}
                  </div>
                )}
                {selectedOrder.notes && (
                  <div style={{ marginTop: '0.4rem', color: '#b45309' }}>
                    <strong>Customer Notes:</strong> {selectedOrder.notes}
                  </div>
                )}
              </div>
            </div>

            {/* Items */}
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#1a1f16', marginBottom: '0.5rem' }}>Order Items</h3>
              <div style={{ border: '1px solid #e5e7eb', borderRadius: '10px', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                  <thead style={{ background: '#f9fafb' }}>
                    <tr>
                      <th style={{ padding: '0.6rem 0.8rem', textAlign: 'left' }}>Item</th>
                      <th style={{ padding: '0.6rem 0.8rem', textAlign: 'center' }}>Qty</th>
                      <th style={{ padding: '0.6rem 0.8rem', textAlign: 'right' }}>Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedOrder.items?.map((item, idx) => (
                      <tr key={idx} style={{ borderTop: '1px solid #f3f4f6' }}>
                        <td style={{ padding: '0.6rem 0.8rem' }}>
                          <strong>{item.name || item.product?.name || item.productId}</strong>
                        </td>
                        <td style={{ padding: '0.6rem 0.8rem', textAlign: 'center' }}>x{item.quantity}</td>
                        <td style={{ padding: '0.6rem 0.8rem', textAlign: 'right' }}>₹{item.subtotal || (item.price * item.quantity)}</td>
                      </tr>
                    ))}
                    <tr style={{ borderTop: '2px solid #e5e7eb', background: '#f9fafb' }}>
                      <td colSpan="2" style={{ padding: '0.75rem 0.8rem', fontWeight: 800 }}>Total Order Value:</td>
                      <td style={{ padding: '0.75rem 0.8rem', textAlign: 'right', fontWeight: 800, color: '#1d5624', fontSize: '1rem' }}>
                        ₹{selectedOrder.totalAmount}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="modal-cancel-btn"
                onClick={() => setSelectedOrder(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const AddProductModal = ({ farmers, authFetch, onClose, onSuccess }) => {
  const [form, setForm] = useState({ name: '', description: '', category: 'grains', farmerId: farmers[0]?.farmerId || '', 'price.mrp': '', 'price.selling': '', 'price.unit': 'kg', 'stock.quantity': '', images: ['', '', '', ''], isOrganic: false, isFeatured: false });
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
    const res = await authFetch('/products', { method: 'POST', body: JSON.stringify(body) });
    if (res.success) onSuccess();
    else setError(res.message);
    setLoading(false);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2>Add New Product</h2>
        {error && <div className="modal-error">{error}</div>}
        <form onSubmit={handleSubmit} className="modal-form">
          <input id="ap-name" required placeholder="Product Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <textarea id="ap-desc" required placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          <div className="modal-row">
            <select id="ap-category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
              {['grains','pulses','spices','oils','dairy','dry-fruits','herbal','other'].map(c => <option key={c}>{c}</option>)}
            </select>
            <select id="ap-farmer" value={form.farmerId} onChange={e => setForm({ ...form, farmerId: e.target.value })}>
              {farmers.map(f => <option key={f.farmerId} value={f.farmerId}>{f.name}</option>)}
            </select>
          </div>
          <div className="modal-row">
            <input id="ap-mrp" type="number" required placeholder="MRP (₹)" value={form['price.mrp']} onChange={e => setForm({ ...form, 'price.mrp': e.target.value })} />
            <input id="ap-selling" type="number" required placeholder="Selling Price (₹)" value={form['price.selling']} onChange={e => setForm({ ...form, 'price.selling': e.target.value })} />
            <select id="ap-unit" value={form['price.unit']} onChange={e => setForm({ ...form, 'price.unit': e.target.value })}>
              {['kg','g','litre','ml','piece','dozen','packet'].map(u => <option key={u}>{u}</option>)}
            </select>
          </div>
          <input id="ap-stock" type="number" required placeholder="Stock Quantity" value={form['stock.quantity']} onChange={e => setForm({ ...form, 'stock.quantity': e.target.value })} />
          <div className="modal-row">
            <input placeholder="Image 1 URL (Main)" value={form.images[0]} onChange={e => updateImageAt(0, e.target.value)} />
            <input placeholder="Image 2 URL" value={form.images[1]} onChange={e => updateImageAt(1, e.target.value)} />
          </div>
          <div className="modal-row">
            <input placeholder="Image 3 URL" value={form.images[2]} onChange={e => updateImageAt(2, e.target.value)} />
            <input placeholder="Image 4 URL" value={form.images[3]} onChange={e => updateImageAt(3, e.target.value)} />
          </div>
          <div className="modal-checks">
            <label><input type="checkbox" id="ap-organic" checked={form.isOrganic} onChange={e => setForm({ ...form, isOrganic: e.target.checked })} /> Organic</label>
            <label><input type="checkbox" id="ap-featured" checked={form.isFeatured} onChange={e => setForm({ ...form, isFeatured: e.target.checked })} /> Featured</label>
          </div>
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="modal-cancel-btn">Cancel</button>
            <button type="submit" id="ap-submit" className="modal-submit-btn" disabled={loading}>{loading ? 'Saving...' : 'Create Product'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const AddFarmerModal = ({ authFetch, onClose, onSuccess }) => {
  const [form, setForm] = useState({ name: '', phone: '', village: '', district: '', state: 'Gujarat', farmingType: 'organic', bio: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    const res = await authFetch('/farmers', { method: 'POST', body: JSON.stringify(form) });
    if (res.success) onSuccess();
    else setError(res.message);
    setLoading(false);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2>Add New Farmer / Seller</h2>
        {error && <div className="modal-error">{error}</div>}
        <form onSubmit={handleSubmit} className="modal-form">
          <input id="af-name" required placeholder="Farmer / Seller Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <input id="af-phone" placeholder="Phone Number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <div className="modal-row">
            <input id="af-village" placeholder="Village" value={form.village} onChange={e => setForm({ ...form, village: e.target.value })} />
            <input id="af-district" placeholder="District" value={form.district} onChange={e => setForm({ ...form, district: e.target.value })} />
            <input id="af-state" placeholder="State" value={form.state} onChange={e => setForm({ ...form, state: e.target.value })} />
          </div>
          <select id="af-farming" value={form.farmingType} onChange={e => setForm({ ...form, farmingType: e.target.value })}>
            <option value="organic">Organic</option>
            <option value="natural">Natural</option>
            <option value="conventional">Conventional</option>
          </select>
          <textarea id="af-bio" placeholder="Bio / About the farmer or seller" value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} />
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="modal-cancel-btn">Cancel</button>
            <button type="submit" id="af-submit" className="modal-submit-btn" disabled={loading}>{loading ? 'Saving...' : 'Add Farmer / Seller'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Admin;
