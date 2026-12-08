import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ConnectModal from './components/ConnectModal';
import BrandLoader from './components/BrandLoader';
import LanguagePopup from './components/LanguagePopup';
import PromoPopup from './components/PromoPopup';
import Home from './pages/Home';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Login from './pages/Login';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Orders from './pages/Orders';
import Admin from './pages/Admin';
import KnowYourSeller from './pages/KnowYourSeller';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { LanguageProvider } from './context/LanguageContext';

// ── Protected Route ───────────────────────────────────────────
const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useAuth();
  if (loading) return <BrandLoader fullScreen label="Loading..." />;
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to={user.role === 'superuser' ? '/admin' : '/shop'} replace />;
  return children;
};

// ── Layout wrapper for marketing pages ──────────────────────
function MarketingLayout({ children, onOpenConnect, isConnectOpen, setIsConnectOpen, connectType }) {
  return (
    <>
      <Navbar onOpenConnect={() => onOpenConnect('Buyer')} />
      <main>{children}</main>
      <ConnectModal isOpen={isConnectOpen} onClose={() => setIsConnectOpen(false)} initialType={connectType} />
      <a
        href="https://wa.me/919016011150"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={32} />
      </a>
      <Footer />
    </>
  );
}

// ── App inner (needs router context for location) ────────────
function AppInner() {
  const { pathname } = useLocation();
  const [isConnectOpen, setIsConnectOpen] = useState(false);
  const [connectType, setConnectType] = useState('Buyer');

  const openConnect = (type = 'Buyer') => {
    setConnectType(type);
    setIsConnectOpen(true);
  };

  const layoutProps = { onOpenConnect: openConnect, isConnectOpen, setIsConnectOpen, connectType };
  const showPromo = !pathname.startsWith('/admin') && !pathname.startsWith('/login');

  return (
    <div className="app-wrapper">
      {showPromo && <PromoPopup />}
      <Routes>
        {/* ── Marketing / public pages ── */}
        <Route path="/" element={
          <MarketingLayout {...layoutProps}>
            <Home onOpenConnect={openConnect} />
          </MarketingLayout>
        } />
        <Route path="/privacy" element={
          <MarketingLayout {...layoutProps}><Privacy /></MarketingLayout>
        } />
        <Route path="/terms" element={
          <MarketingLayout {...layoutProps}><Terms /></MarketingLayout>
        } />

        {/* ── Auth ── */}
        <Route path="/login" element={<Login />} />
        <Route path="/admin1" element={<Login adminOnly={true} />} />

        {/* ── Shop (public) ── */}
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/product/:productId" element={<ProductDetail />} />
        <Route path="/sellers" element={<KnowYourSeller />} />
        <Route path="/sellers/:farmerId" element={<KnowYourSeller />} />

        {/* ── Wishlist (Flipkart style) ── */}
        <Route path="/wishlist" element={<Wishlist />} />

        {/* ── Cart (customer only) ── */}
        <Route path="/cart" element={
          <ProtectedRoute role="customer"><Cart /></ProtectedRoute>
        } />

        {/* ── Orders and Status Tracking ── */}
        <Route path="/orders" element={<Orders />} />
        <Route path="/orders/:orderId" element={<Orders />} />

        {/* ── Admin (superuser only) ── */}
        <Route path="/admin" element={
          <ProtectedRoute role="superuser"><Admin /></ProtectedRoute>
        } />

        {/* ── Fallback ── */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

// ── Root App ─────────────────────────────────────────────────
function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <Router>
              <LanguagePopup />
              <AppInner />
            </Router>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
