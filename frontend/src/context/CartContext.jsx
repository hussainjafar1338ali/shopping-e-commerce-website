import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);

function load(key) {
  try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => load("mr_cart"));
  const [wishlist, setWishlist] = useState(() => load("mr_wishlist"));

  useEffect(() => { localStorage.setItem("mr_cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("mr_wishlist", JSON.stringify(wishlist)); }, [wishlist]);

  const addToCart = (product, size, color, qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.productId === product._id && c.size === size && c.color === color);
      if (idx > -1) {
        const next = [...prev];
        next[idx].qty += qty;
        return next;
      }
      return [...prev, {
        productId: product._id, name: product.name, image: product.images?.[0]?.url,
        price: product.finalPrice ?? product.price, size, color, qty,
      }];
    });
  };

  const updateQty = (idx, qty) => setCart((prev) => prev.map((c, i) => (i === idx ? { ...c, qty: Math.max(1, qty) } : c)));
  const removeFromCart = (idx) => setCart((prev) => prev.filter((_, i) => i !== idx));
  const clearCart = () => setCart([]);

  const toggleWishlist = (productId) =>
    setWishlist((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]));

  const cartTotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const cartCount = cart.reduce((n, c) => n + c.qty, 0);

  return (
    <CartContext.Provider value={{
      cart, addToCart, updateQty, removeFromCart, clearCart, cartTotal, cartCount,
      wishlist, toggleWishlist,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
