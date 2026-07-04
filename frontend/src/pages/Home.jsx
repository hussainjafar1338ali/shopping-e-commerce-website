import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MessageCircle, ShieldCheck, Tag, Sparkles, Heart, RefreshCw, Truck, Headphones } from "lucide-react";
import api, { waLink, SHOP_NAME } from "../api/api.js";
import ProductCard from "../components/ProductCard.jsx";
import StitchDivider from "../components/StitchDivider.jsx";

const CATEGORIES = ["Men", "Women", "Boys", "Girls", "Kids", "Party Wear"];

const WHY_US = [
  { icon: ShieldCheck, label: "Premium Quality" },
  { icon: Tag, label: "Affordable Price" },
  { icon: Sparkles, label: "Latest Fashion" },
  { icon: Heart, label: "Trusted Family Store" },
  { icon: RefreshCw, label: "Easy Exchange" },
  { icon: Truck, label: "Fast Service" },
  { icon: Headphones, label: "Friendly Support" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

export default function Home() {
  const [newArrivals, setNewArrivals] = useState([]);
  const [banners, setBanners] = useState([]);

  useEffect(() => {
    api.get("/products?tag=New Arrival&limit=8").then((res) => setNewArrivals(res.data.items)).catch(() => {});
    api.get("/banners").then((res) => setBanners(res.data)).catch(() => {});
  }, []);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={banners[0]?.image?.url || "https://picsum.photos/seed/hero-fashion/1600/1000"}
            alt="Fashion collection"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-base via-base/80 to-base/40" />
          <div className="absolute inset-0 bg-grad-mesh" />
        </div>

        {/* floating ambient accents */}
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="hidden sm:block absolute top-24 right-16 w-40 h-40 rounded-full bg-violet/20 blur-3xl pointer-events-none"
        />
        <motion.div
          animate={{ y: [0, 16, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="hidden sm:block absolute bottom-24 left-10 w-52 h-52 rounded-full bg-cyan/10 blur-3xl pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 sm:py-36 lg:py-48 text-ivory">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs tracking-[0.3em] uppercase font-semibold mb-3 gradient-text font-utility"
          >
            Palhana Road · Murtganj · Kaushambi
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl leading-[1.05] max-w-2xl"
          >
            Style That <span className="gradient-text">Defines You</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 max-w-xl text-base sm:text-lg text-muted"
          >
            Premium fashion collection for Men, Women, Boys, Girls &amp; Kids.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Link to="/shop" className="px-7 py-3.5 rounded-full btn-gradient font-semibold text-sm tracking-wide">
              Shop Now
            </Link>
            <a
              href={waLink(`Hi ${SHOP_NAME}! I'd like to know more about your collection.`)}
              target="_blank"
              rel="noreferrer"
              className="px-7 py-3.5 rounded-full border border-white/20 glass-panel font-semibold text-sm tracking-wide flex items-center gap-2 hover:border-violet/60 hover:text-violet-light transition"
            >
              <MessageCircle size={17} /> WhatsApp Order
            </a>
          </motion.div>
        </div>
      </section>

      {/* CATEGORIES */}
      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-ivory"
      >
        <motion.div variants={fadeUp} className="text-center mb-10">
          <p className="text-xs tracking-[0.3em] uppercase font-semibold mb-3 gradient-text font-utility">Shop by Category</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl">Every Occasion, Every Age</h2>
        </motion.div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((c) => (
            <motion.div key={c} variants={fadeUp}>
              <Link
                to={`/shop?category=${encodeURIComponent(c)}`}
                className="group relative rounded-2xl overflow-hidden aspect-[3/4] block glass-card"
              >
                <img
                  src={`https://picsum.photos/seed/cat-${c}/500/650`}
                  alt={c}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <span className="absolute bottom-4 left-4 font-display font-semibold text-white text-sm">{c}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <StitchDivider />

      {/* NEW ARRIVALS */}
      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-ivory"
      >
        <motion.div variants={fadeUp} className="text-center mb-8">
          <p className="text-xs tracking-[0.3em] uppercase font-semibold mb-3 gradient-text font-utility">Just Landed</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl">New Arrivals</h2>
        </motion.div>
        {newArrivals.length === 0 ? (
          <p className="text-center text-muted text-sm">New products will appear here once the admin adds them.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {newArrivals.map((p) => (
              <motion.div key={p._id} variants={fadeUp}>
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
        )}
      </motion.section>

      {/* WHY US */}
      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="py-20 bg-white/[0.02] text-ivory"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} className="text-center mb-12">
            <p className="text-xs tracking-[0.3em] uppercase font-semibold mb-3 gradient-text font-utility">Our Promise</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl">Why Choose Us</h2>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {WHY_US.map(({ icon: Icon, label }) => (
              <motion.div key={label} variants={fadeUp} className="rounded-2xl p-6 text-center glass-card">
                <Icon size={26} className="mx-auto mb-3 text-violet-light" />
                <p className="text-sm font-semibold font-display">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
