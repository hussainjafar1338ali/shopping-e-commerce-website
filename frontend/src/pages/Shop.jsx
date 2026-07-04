import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../api/api.js";
import ProductCard from "../components/ProductCard.jsx";

const CATEGORIES = ["Men", "Women", "Boys", "Girls", "Kids", "Party Wear"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const TAGS = ["New Arrival", "Trending", "Best Seller", "Sale"];

const selectClass =
  "text-xs font-semibold px-3 py-2 rounded-full border border-white/15 bg-transparent glass-panel outline-none focus:border-violet/60 transition-colors";

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState("newest");

  const category = params.get("category") || "";
  const tag = params.get("tag") || "";
  const size = params.get("size") || "";
  const search = params.get("search") || "";

  useEffect(() => {
    setLoading(true);
    const query = new URLSearchParams();
    if (category) query.set("category", category);
    if (tag) query.set("tag", tag);
    if (size) query.set("size", size);
    if (search) query.set("search", search);
    if (sort) query.set("sort", sort);
    query.set("limit", "24");

    api.get(`/products?${query.toString()}`)
      .then((res) => setItems(res.data.items))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, [category, tag, size, search, sort]);

  const setFilter = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-ivory">
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="font-display font-bold text-3xl mb-6"
      >
        {category || "All Products"}
      </motion.h1>

      <div className="flex flex-wrap gap-3 mb-8">
        <select value={category} onChange={(e) => setFilter("category", e.target.value)} className={selectClass}>
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={size} onChange={(e) => setFilter("size", e.target.value)} className={selectClass}>
          <option value="">All Sizes</option>
          {SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={tag} onChange={(e) => setFilter("tag", e.target.value)} className={selectClass}>
          <option value="">All Tags</option>
          {TAGS.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className={selectClass}>
          <option value="newest">Newest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="rounded-2xl overflow-hidden glass-card">
              <div className="aspect-[3/4] skeleton" />
              <div className="p-3 space-y-2">
                <div className="h-2 w-1/2 rounded skeleton" />
                <div className="h-3 w-3/4 rounded skeleton" />
                <div className="h-3 w-1/3 rounded skeleton" />
              </div>
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-20 glass-card rounded-2xl">
          <p className="text-muted text-sm">No products found — try a different filter.</p>
        </div>
      ) : (
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
        >
          {items.map((p) => (
            <motion.div key={p._id} variants={fadeUp}>
              <ProductCard product={p} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
