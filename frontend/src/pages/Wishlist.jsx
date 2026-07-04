import React, { useEffect, useState } from "react";
import { useCart } from "../context/CartContext.jsx";
import api from "../api/api.js";
import ProductCard from "../components/ProductCard.jsx";

export default function Wishlist() {
  const { wishlist } = useCart();
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (wishlist.length === 0) { setItems([]); return; }
    Promise.all(wishlist.map((id) => api.get(`/products/${id}`).then((r) => r.data).catch(() => null)))
      .then((res) => setItems(res.filter(Boolean)));
  }, [wishlist]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-ivory">
      <h1 className="font-display font-bold text-2xl mb-6">Your Wishlist</h1>
      {items.length === 0 ? (
        <p className="text-neutral-400 text-sm">Nothing saved yet — tap the heart on any product.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {items.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  );
}
