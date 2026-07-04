import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MessageCircle, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { orderOnWhatsApp } from "../api/api.js";

export default function ProductCard({ product }) {
  const [idx, setIdx] = useState(0);
  const { wishlist, toggleWishlist } = useCart();
  const images = product.images?.length ? product.images : [{ url: "https://picsum.photos/seed/placeholder/700/900" }];
  const inWishlist = wishlist.includes(product._id);
  const finalPrice = product.finalPrice ?? Math.round(product.price * (1 - (product.discountPercent || 0) / 100));

  const cycle = (dir, e) => { e.preventDefault(); setIdx((i) => (i + dir + images.length) % images.length); };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group rounded-2xl overflow-hidden glass-card flex flex-col"
    >
      <Link to={`/product/${product._id}`} className="relative aspect-[3/4] overflow-hidden block bg-panel">
        <AnimatePresence mode="wait">
          <motion.img
            key={idx}
            src={images[idx].url}
            alt={product.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.tags?.map((t) => (
            <span
              key={t}
              className={`text-[10px] font-bold px-2 py-1 rounded-full font-utility ${
                t === "Sale" ? "bg-cyan text-base" : "bg-grad-primary text-white"
              }`}
            >
              {t}
            </span>
          ))}
        </div>
        {product.discountPercent > 0 && (
          <span className="absolute top-2 right-2 bg-cyan text-base text-[10px] font-bold px-2 py-1 rounded-full font-utility">
            -{product.discountPercent}%
          </span>
        )}
        <button
          onClick={(e) => { e.preventDefault(); toggleWishlist(product._id); }}
          className="absolute bottom-2 right-2 bg-black/50 backdrop-blur rounded-full p-2"
          aria-label="Toggle wishlist"
        >
          <motion.span whileTap={{ scale: 1.4 }} className="block">
            <Heart size={15} className={inWishlist ? "fill-violet-light text-violet-light" : "text-white"} />
          </motion.span>
        </button>
        {images.length > 1 && (
          <>
            <button onClick={(e) => cycle(-1, e)} className="absolute left-1 top-1/2 -translate-y-1/2 bg-black/40 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity" aria-label="Previous image">
              <ChevronLeft size={14} className="text-white" />
            </button>
            <button onClick={(e) => cycle(1, e)} className="absolute right-1 top-1/2 -translate-y-1/2 bg-black/40 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity" aria-label="Next image">
              <ChevronRight size={14} className="text-white" />
            </button>
          </>
        )}
      </Link>

      <div className="p-3 flex flex-col flex-1">
        <p className="text-[10px] uppercase tracking-wide font-semibold text-muted font-utility">{product.brand}</p>
        <Link to={`/product/${product._id}`} className="text-sm font-semibold font-display leading-tight mt-0.5 line-clamp-2 hover:text-violet-light transition-colors">
          {product.name}
        </Link>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="text-sm font-bold gradient-text">₹{finalPrice}</span>
          {product.discountPercent > 0 && <span className="text-xs line-through text-muted">₹{product.price}</span>}
        </div>
        {product.rating > 0 && (
          <div className="flex items-center gap-1 mt-1">
            <Star size={12} className="fill-cyan text-cyan" />
            <span className="text-xs text-muted">{product.rating.toFixed(1)} ({product.numReviews})</span>
          </div>
        )}
        <div className="mt-3 flex gap-1.5">
          <Link to={`/product/${product._id}`} className="flex-1 py-2 rounded-full btn-gradient text-xs font-semibold text-center">
            View
          </Link>
          <button
            onClick={() => orderOnWhatsApp(product)}
            className="flex-1 py-2 rounded-full bg-[#25D366] text-black text-xs font-semibold flex items-center justify-center gap-1 hover:brightness-105 transition"
          >
            <MessageCircle size={12} /> Order
          </button>
        </div>
      </div>
    </motion.div>
  );
}
