import React, { createContext, useState, useMemo } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addItem = (dish) => {
    setCartItems((currentItems) => {
      const existing = currentItems.find((item) => item._id === dish._id);
      if (existing) {
        return currentItems.map((item) =>
          item._id === dish._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...currentItems, { ...dish, quantity: 1 }];
    });
  };

  const removeItem = (dishId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item._id !== dishId)
    );
  };

  const updateQuantity = (dishId, delta) => {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item._id === dishId ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => setCartItems([]);

  const total = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const cartCount = useMemo(
    () => cartItems.reduce((count, item) => count + item.quantity, 0),
    [cartItems]
  );

  return (
    <CartContext.Provider
      value={{ cartItems, addItem, removeItem, updateQuantity, clearCart, total, cartCount }}
    >
      {children}
    </CartContext.Provider>
  );
}
