import React, { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);
const storageKey = 'a3det-fann-cart';

function readStoredItems() {
  const saved = window.localStorage.getItem(storageKey);
  if (!saved) return [];
  const items = JSON.parse(saved);
  if (!Array.isArray(items) || items.some(item =>
    !item || typeof item.name !== 'string' || typeof item.image !== 'string'
    || (item.category !== undefined && typeof item.category !== 'string')
    || !Number.isFinite(item.price) || !Number.isInteger(item.quantity) || item.quantity < 1
  )) {
    throw new Error('Stored cart contains invalid items');
  }
  return items;
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredItems);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items]);

  function addItem(product, quantity) {
    const cartProduct = { category: 'Shop', ...product };
    setItems(current => {
      const existing = current.find(item => item.name === cartProduct.name
        && (item.category || 'Shop') === cartProduct.category);
      if (existing) {
        return current.map(item => item.name === cartProduct.name
          && (item.category || 'Shop') === cartProduct.category
          ? { ...item, quantity: item.quantity + quantity }
          : item);
      }
      return [...current, { ...cartProduct, quantity }];
    });
  }

  function removeItem(name) {
    setItems(current => current.filter(item => item.name !== name));
  }

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

  return <CartContext.Provider value={{ items, itemCount, subtotal, addItem, removeItem }}>
    {children}
  </CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('useCart must be used within a CartProvider');
  return cart;
}
