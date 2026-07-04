import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Heart, Star } from "lucide-react";
import toast from "react-hot-toast";
import api, { orderOnWhatsApp } from "../api/api.js";
import { useCart } from "../context/CartContext.jsx";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [imgIdx, setImgIdx] = useState(0);
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [qty, setQty] = useState(1);
  const [zoom, setZoom] = useState(false);
  const { addToCart, wishlist, toggleWishlist } = useCart();

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => {
      setProduct(res.data);
      setSize(res.data.sizes?.[0] || "");
      setColor(res.data.colors?.[0]?.name || "");
    });
    api.get(`/reviews/${id}`).then((res) => setReviews(res.data)).catch(() => {});
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-ivory grid lg:grid-cols-2 gap-10">
        <div className="aspect-[4/5] rounded-2xl skeleton" />
        <div className="space-y-4">
          <div className="h-3 w-1/4 rounded skeleton" />
          <div className="h-8 w-3/4 rounded skeleton" />
          <div className="h-6 w-1/3 rounded skeleton" />
          <div className="h-24 w-full rounded skeleton" />
        </div>
      </div>
    );
  }

  const finalPrice = product.finalPrice ?? Math.round(product.price * (1 - (product.discountPercent || 0) / 100));
  const images = product.images?.length ? product.images : [{ url: "https://picsum.photos/seed/placeholder/800/1000" }];
  const inWishlist = wishlist.includes(product._id);

  const handleAdd = () => {
    addToCart(product, size, color, qty);
    toast.success("Added to cart");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-ivory grid lg:grid-cols-2 gap-10"
    >
      <div>
        <div
          className={`relative aspect-[4/5] rounded-2xl overflow-hidden glass-card cursor-zoom-in ${zoom ? "cursor-zoom-out" : ""}`}
          onClick={() => setZoom((z) => !z)}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={imgIdx}
              src={images[imgIdx].url}
              alt={product.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className={`w-full h-full object-cover transition-transform duration-300 ${zoom ? "scale-150" : "scale-100"}`}
            />
          </AnimatePresence>
        </div>
        {images.length > 1 && (
          <div className="flex gap-2 mt-3">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setImgIdx(i)}
                className={`w-16 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                  i === imgIdx ? "border-violet-light" : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <img src={img.url} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
        {product.videos?.length > 0 && (
          <video src={product.videos[0].url} controls className="w-full mt-3 rounded-2xl glass-card" />
        )}
      </div>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="flex gap-2 mb-2">
          {product.tags?.map((t) => (
            <span key={t} className={`text-[10px] font-bold px-2 py-1 rounded-full font-utility ${t === "Sale" ? "bg-cyan text-base" : "bg-grad-primary text-white"}`}>{t}</span>
          ))}
        </div>
        <p className="text-xs uppercase tracking-wide text-muted font-semibold font-utility">{product.brand}</p>
        <h1 className="font-display font-bold text-2xl sm:text-3xl mt-1">{product.name}</h1>

        {product.rating > 0 && (
          <div className="flex items-center gap-1 mt-2">
            {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} className={i < Math.round(product.rating) ? "fill-cyan text-cyan" : "text-white/20"} />)}
            <span className="text-xs text-muted ml-1">({product.numReviews} reviews)</span>
          </div>
        )}

        <div className="flex items-center gap-3 mt-4">
          <span className="text-2xl font-bold gradient-text">₹{finalPrice}</span>
          {product.discountPercent > 0 && (
            <>
              <span className="text-base line-through text-muted">₹{product.price}</span>
              <span className="text-xs bg-cyan text-base px-2 py-1 rounded-full font-bold">-{product.discountPercent}%</span>
            </>
          )}
        </div>

        <p className="text-sm text-muted mt-2">{product.stock > 0 ? `In stock (${product.stock} left)` : "Out of stock"}</p>
        <p className="text-sm mt-4 text-neutral-300">{product.description}</p>
        <p className="text-sm mt-2 text-muted"><span className="font-semibold text-ivory">Fabric:</span> {product.fabric}</p>

        {product.sizes?.length > 0 && (
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wide mb-2 font-utility text-muted">Size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    size === s ? "btn-gradient border-transparent" : "border-white/20 hover:border-violet/50"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {product.colors?.length > 0 && (
          <div className="mt-4">
            <p className="text-xs font-semibold uppercase tracking-wide mb-2 font-utility text-muted">Colour</p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setColor(c.name)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    color === c.name ? "border-violet-light" : "border-white/20 hover:border-violet/50"
                  }`}
                >
                  <span className="w-3 h-3 rounded-full border border-white/30" style={{ background: c.hex }} /> {c.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center gap-3 mt-5">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-1.5 rounded-full glass-panel border border-white/20" aria-label="Decrease quantity">-</button>
          <motion.span key={qty} initial={{ scale: 1.3 }} animate={{ scale: 1 }} className="w-6 text-center">{qty}</motion.span>
          <button onClick={() => setQty((q) => q + 1)} className="px-3 py-1.5 rounded-full glass-panel border border-white/20" aria-label="Increase quantity">+</button>
        </div>

        <div className="flex flex-wrap gap-3 mt-6">
          <motion.button whileTap={{ scale: 0.96 }} onClick={handleAdd} disabled={product.stock === 0} className="px-6 py-3 rounded-full btn-gradient font-semibold text-sm disabled:opacity-40">
            Add to Cart
          </motion.button>
          <button onClick={() => toggleWishlist(product._id)} className="px-6 py-3 rounded-full glass-panel border border-white/20 font-semibold text-sm flex items-center gap-2 hover:border-violet/50 transition-colors">
            <Heart size={16} className={inWishlist ? "fill-violet-light text-violet-light" : ""} /> Wishlist
          </button>
          <button onClick={() => orderOnWhatsApp(product)} className="px-6 py-3 rounded-full bg-[#25D366] text-black font-semibold text-sm flex items-center gap-2 hover:brightness-105 transition">
            <MessageCircle size={16} /> Order on WhatsApp
          </button>
        </div>

        {/* reviews */}
        <div className="mt-10">
          <h3 className="font-display font-semibold text-lg mb-3">Reviews</h3>
          {reviews.length === 0 ? (
            <p className="text-sm text-muted">No reviews yet.</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((r) => (
                <div key={r._id} className="border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={12} className={i < r.rating ? "fill-cyan text-cyan" : "text-white/20"} />)}
                    <span className="text-xs font-semibold">{r.name}</span>
                  </div>
                  {r.comment && <p className="text-sm text-neutral-300 mt-1">{r.comment}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
