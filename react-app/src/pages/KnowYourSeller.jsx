import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Award, Leaf, MapPin, Search, ShoppingBag, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import BrandLoader from '../components/BrandLoader';
import './KnowYourSeller.css';

const KnowYourSeller = () => {
  const { farmerId } = useParams();
  const navigate = useNavigate();
  const { authFetch } = useAuth();

  const [sellers, setSellers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([
      authFetch('/farmers'),
      authFetch('/products?limit=200')
    ]).then(([farmsRes, prodsRes]) => {
      if (!active) return;
      if (farmsRes?.success) setSellers(farmsRes.data || []);
      if (prodsRes?.success) setProducts(prodsRes.data || []);
      setLoading(false);
    }).catch(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, []);

  if (loading) return <BrandLoader fullScreen label="Loading sellers & farmers..." />;

  const selectedSeller = farmerId
    ? sellers.find(s => s.farmerId === farmerId)
    : null;

  const getYearsText = (s) => {
    const yrs = s.computedChemicalFreeYears || s.chemicalFreeBaseYears || s.chemicalFreeYear;
    if (!yrs) return null;
    return `${yrs} Year${Number(yrs) > 1 ? 's' : ''} Chemical-Free`;
  };

  if (farmerId && selectedSeller) {
    const sellerProducts = products.filter(p => p.farmer?.farmerId === selectedSeller.farmerId);
    const yearsBadge = getYearsText(selectedSeller);

    return (
      <div className="kys-page">
        <header className="kys-topbar">
          <div className="kys-container kys-topbar-inner">
            <button type="button" className="kys-back-btn" onClick={() => navigate('/sellers')}>
              <ArrowLeft size={18} />
              <span>All Sellers</span>
            </button>
            <Link to="/" className="kys-brand-link">
              <img src="/image/logo.png" alt="Healthify Haat" className="kys-logo" />
            </Link>
            <Link to="/shop" className="kys-shop-btn">
              <ShoppingBag size={16} /> Shop
            </Link>
          </div>
        </header>

        <main className="kys-container kys-profile-main">
          <section className="kys-profile-hero">
            <div className="kys-profile-avatar-ring">
              <div className="kys-profile-avatar">
                {selectedSeller.photo ? (
                  <img src={selectedSeller.photo} alt={selectedSeller.name} />
                ) : (
                  <span>{(selectedSeller.brandName || selectedSeller.name || 'S').charAt(0)}</span>
                )}
              </div>
            </div>

            <div className="kys-profile-info">
              <h1 className="kys-profile-brand">{selectedSeller.brandName || selectedSeller.name}</h1>
              {selectedSeller.brandName && (
                <p className="kys-profile-owner">Owner: <strong>{selectedSeller.name}</strong></p>
              )}
              <div className="kys-profile-badges">
                <span className="kys-id-pill">{selectedSeller.farmerId}</span>
                {selectedSeller.farmingType && (
                  <span className="kys-type-pill">
                    <Leaf size={12} /> {selectedSeller.farmingType}
                  </span>
                )}
                {yearsBadge && (
                  <span className="kys-year-pill">
                    <Sparkles size={12} /> {yearsBadge}
                  </span>
                )}
              </div>

              {(selectedSeller.fullAddress || selectedSeller.village || selectedSeller.district) && (
                <div className="kys-profile-address">
                  <MapPin size={15} />
                  <span>
                    {selectedSeller.fullAddress || [selectedSeller.village, selectedSeller.district, selectedSeller.state].filter(Boolean).join(', ')}
                  </span>
                </div>
              )}

              {selectedSeller.awards && (
                <div className="kys-profile-award">
                  <Award size={15} /> <span>{selectedSeller.awards}</span>
                </div>
              )}

              {selectedSeller.productsList && (
                <p className="kys-profile-plist">
                  <strong>Specialties:</strong> {selectedSeller.productsList}
                </p>
              )}
            </div>
          </section>

          {selectedSeller.bio && (
            <section className="kys-section-card">
              <h2>Story &amp; Journey</h2>
              <p className="kys-story-text">{selectedSeller.bio}</p>
            </section>
          )}

          {selectedSeller.productPhotos?.filter(Boolean).length > 0 && (
            <section className="kys-section-card">
              <h2>From Field</h2>
              <div className="kys-gallery-grid">
                {selectedSeller.productPhotos.filter(Boolean).map((url, idx) => (
                  <img key={idx} src={url} alt={`${selectedSeller.name} ${idx + 1}`} />
                ))}
              </div>
            </section>
          )}

          <section className="kys-section-card">
            <h2>All Products by {selectedSeller.brandName || selectedSeller.name} ({sellerProducts.length})</h2>
            {sellerProducts.length === 0 ? (
              <p className="kys-empty-msg">No products listed yet for this seller.</p>
            ) : (
              <div className="kys-products-grid">
                {sellerProducts.map(p => (
                  <Link to={`/shop/product/${p.productId}`} key={p.productId} className="kys-product-card">
                    <div className="kys-product-img">
                      <img
                        src={p.images?.[0] || '/image/sharbati-wheat.jpg'}
                        alt={p.name}
                        onError={(e) => { e.currentTarget.src = '/image/sharbati-wheat.jpg'; }}
                      />
                    </div>
                    <div className="kys-product-body">
                      <span className="kys-product-cat">{p.category}</span>
                      <h3>{p.name}</h3>
                      <div className="kys-product-price">
                        ₹{p.price?.selling}<small>/{p.price?.unit || 'kg'}</small>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    );
  }

  const filteredSellers = sellers.filter(s => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    const hay = `${s.farmerId || ''} ${s.name || ''} ${s.brandName || ''} ${s.productsList || ''} ${s.fullAddress || ''} ${s.village || ''} ${s.district || ''}`.toLowerCase();
    return hay.includes(q);
  });

  return (
    <div className="kys-page">
      <header className="kys-topbar">
        <div className="kys-container kys-topbar-inner">
          <Link to="/" className="kys-back-btn">
            <ArrowLeft size={18} />
            <span>Home</span>
          </Link>
          <Link to="/" className="kys-brand-link">
            <img src="/image/logo.png" alt="Healthify Haat" className="kys-logo" />
          </Link>
          <Link to="/shop" className="kys-shop-btn">
            <ShoppingBag size={16} /> Shop
          </Link>
        </div>
      </header>

      <main className="kys-container kys-list-main">
        <div className="kys-list-header">
          <div>
            <h1>Know Your Seller</h1>
            <p>Meet the real farmers, artisans, and honest producers behind every product on Healthify Haat.</p>
          </div>
          <div className="kys-search-wrap">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search seller, ID (SLR-...), brand, city, or product..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="kys-sellers-grid">
          {filteredSellers.map(s => {
            const yearsBadge = getYearsText(s);
            const count = products.filter(p => p.farmer?.farmerId === s.farmerId).length;
            return (
              <Link to={`/sellers/${s.farmerId}`} key={s.farmerId} className="kys-seller-card">
                <div className="kys-card-top">
                  <div className="kys-card-ring">
                    <div className="kys-card-avatar">
                      {s.photo ? (
                        <img src={s.photo} alt={s.name} />
                      ) : (
                        <span>{(s.brandName || s.name || 'S').charAt(0)}</span>
                      )}
                    </div>
                  </div>
                  <div className="kys-card-head">
                    <h3>{s.brandName || s.name}</h3>
                    {s.brandName && <p className="kys-card-owner">by {s.name}</p>}
                    <div className="kys-card-badges">
                      <span className="kys-id-pill">{s.farmerId}</span>
                      {yearsBadge && <span className="kys-year-pill">{yearsBadge}</span>}
                    </div>
                  </div>
                </div>

                {(s.fullAddress || s.village || s.district) && (
                  <p className="kys-card-loc">
                    <MapPin size={13} /> {s.fullAddress || [s.village, s.district, s.state].filter(Boolean).join(', ')}
                  </p>
                )}

                {s.productsList && (
                  <p className="kys-card-products"><strong>Products:</strong> {s.productsList}</p>
                )}

                <div className="kys-card-footer">
                  <span>{count} Product{count !== 1 ? 's' : ''} in Shop</span>
                  <span className="kys-view-link">View Profile →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default KnowYourSeller;
