import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Search, Heart, ShoppingBag, User } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Men", to: "/shop?category=Men" },
  { label: "Women", to: "/shop?category=Women" },
  { label: "Boys", to: "/shop?category=Boys" },
  { label: "Girls", to: "/shop?category=Girls" },
  { label: "Kids", to: "/shop?category=Kids" },
  { label: "Party Wear", to: "/shop?category=Party Wear" },
  { label: "New Arrival", to: "/shop?tag=New Arrival" },
  { label: "Sale", to: "/shop?tag=Sale" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [q, setQ] = useState("");
  const { cartCount, wishlist } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const submitSearch = (e) => {
    e.preventDefault();
    navigate(`/shop?search=${encodeURIComponent(q)}`);
  };

  return (
    <header
      className={`sticky top-0 z-40 glass text-ivory border-b transition-colors duration-300 ${
        scrolled ? "bg-base/85 border-white/10" : "bg-base/40 border-white/5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu size={24} />
        </button>

        <Link to="/" className="flex flex-col leading-none shrink-0">
          <span className="font-display font-bold text-base sm:text-lg gradient-text tracking-wide">
            MUSKAN &amp; RAJ
          </span>
          <span className="text-[9px] sm:text-[10px] tracking-[0.25em] uppercase text-muted font-utility">
            Fashion Clothes Center
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-5 text-sm font-medium">
          {NAV_LINKS.map((l) => (
            <Link key={l.label} to={l.to} className="relative py-1 group">
              <span className="transition-colors group-hover:text-white">{l.label}</span>
              <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-grad-primary rounded-full transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <form
            onSubmit={submitSearch}
            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/15 w-52 glass-panel focus-within:border-violet/60 transition-colors"
          >
            <Search size={15} className="text-muted shrink-0" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products…"
              className="bg-transparent outline-none text-sm w-full placeholder:text-muted"
            />
          </form>
          <Link to={user ? "/profile" : "/login"} className="hover:text-violet-light transition-colors" aria-label="Account">
            <User size={20} />
          </Link>
          <Link to="/wishlist" className="relative hover:text-violet-light transition-colors" aria-label="Wishlist">
            <Heart size={20} />
            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-grad-primary text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-glow">
                {wishlist.length}
              </span>
            )}
          </Link>
          <Link to="/cart" className="relative hover:text-violet-light transition-colors" aria-label="Cart">
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className="absolute -top-2 -right-2 bg-cyan text-base text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center"
              >
                {cartCount}
              </motion.span>
            )}
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="lg:hidden fixed inset-0 z-50 bg-black/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="absolute left-0 top-0 h-full w-72 glass-panel bg-base p-6 flex flex-col gap-5"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-display font-bold gradient-text">MUSKAN &amp; RAJ</span>
                <button onClick={() => setOpen(false)} aria-label="Close menu">
                  <X size={22} />
                </button>
              </div>
              {NAV_LINKS.map((l) => (
                <Link key={l.label} to={l.to} onClick={() => setOpen(false)} className="text-sm font-medium hover:text-violet-light transition-colors">
                  {l.label}
                </Link>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
