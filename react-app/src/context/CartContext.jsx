import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { user, authFetch } = useAuth();
  const [cart, setCart] = useState({ items: [], total: 0, count: 0 });
  const [cartLoading, setCartLoading] = useState(false);

  const fetchCart = async () => {
    if (!user || user.role !== 'customer') return;
    setCartLoading(true);
    const data = await authFetch('/cart');
    if (data.success) setCart(data.data);
    setCartLoading(false);
  };

  useEffect(() => { fetchCart(); }, [user]);

  const addToCart = async (productId, quantity = 1) => {
    const data = await authFetch('/cart/add', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity })
    });
    if (data.success) await fetchCart();
    return data;
  };

  const updateItem = async (productId, quantity) => {
    const data = await authFetch('/cart/update', {
      method: 'PATCH',
      body: JSON.stringify({ productId, quantity })
    });
    if (data.success) await fetchCart();
    return data;
  };

  const clearCart = async () => {
    await authFetch('/cart/clear', { method: 'DELETE' });
    setCart({ items: [], total: 0, count: 0 });
  };

  return (
    <CartContext.Provider value={{ cart, cartLoading, fetchCart, addToCart, updateItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
