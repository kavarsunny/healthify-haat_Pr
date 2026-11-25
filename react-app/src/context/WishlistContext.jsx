import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { useCart } from './CartContext';

const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const { user, authFetch } = useAuth();
  const { addToCart } = useCart();

  // Wishlist items stored as array of product objects or IDs
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('hh_wishlist') || '[]');
    } catch {
      return [];
    }
  });

  const [toastMessage, setToastMessage] = useState('');

  // Persist to localStorage whenever wishlist changes
  useEffect(() => {
    try {
      localStorage.setItem('hh_wishlist', JSON.stringify(wishlist));
    } catch (err) {
      console.error('Failed to save wishlist to localStorage', err);
    }
  }, [wishlist]);

  // Sync with backend if user is logged in
  useEffect(() => {
    if (user && wishlist.length > 0) {
      authFetch('/wishlist/sync', {
        method: 'POST',
        body: JSON.stringify({ productIds: wishlist.map(p => (typeof p === 'string' ? p : p.productId)) })
      }).catch(() => {});
    }
  }, [user]);

  const showWishlistToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const isInWishlist = (productId) => {
    return wishlist.some(item => (typeof item === 'string' ? item : item.productId) === productId);
  };

  const addToWishlist = (product) => {
    const pId = typeof product === 'string' ? product : product.productId;
    if (!isInWishlist(pId)) {
      setWishlist(prev => [product, ...prev]);
      showWishlistToast('❤️ Added to your Wishlist!');
      if (user) {
        authFetch(`/wishlist/${pId}`, { method: 'POST' }).catch(() => {});
      }
    }
  };

  const removeFromWishlist = (productId) => {
    setWishlist(prev => prev.filter(item => (typeof item === 'string' ? item : item.productId) !== productId));
    showWishlistToast('Removed from your Wishlist.');
    if (user) {
      authFetch(`/wishlist/${productId}`, { method: 'DELETE' }).catch(() => {});
    }
  };

  const toggleWishlist = (product) => {
    const pId = typeof product === 'string' ? product : product.productId;
    if (isInWishlist(pId)) {
      removeFromWishlist(pId);
      return false;
    } else {
      addToWishlist(product);
      return true;
    }
  };

  const moveToCart = async (product) => {
    const pId = typeof product === 'string' ? product : product.productId;
    await addToCart(pId, 1);
    removeFromWishlist(pId);
    showWishlistToast('🛒 Moved to your Shopping Cart!');
  };

  const clearWishlist = () => {
    setWishlist([]);
    localStorage.removeItem('hh_wishlist');
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        wishlistCount: wishlist.length,
        isInWishlist,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        moveToCart,
        clearWishlist,
        toastMessage
      }}
    >
      {children}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '80px',
          right: '24px',
          background: '#1d5624',
          color: '#ffffff',
          padding: '0.75rem 1.25rem',
          borderRadius: '99px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
          fontWeight: 700,
          fontSize: '0.9rem',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          animation: 'fadeInUp 0.3s ease'
        }}>
          <span>{toastMessage}</span>
        </div>
      )}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within WishlistProvider');
  return context;
};
