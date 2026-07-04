import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, MessageCircle, CreditCard, ShoppingBag } from "lucide-react";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import api, { waLink, SHOP_NAME } from "../api/api.js";

export default function Cart() {
  const { cart, updateQty, removeFromCart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);

  const whatsappCheckout = () => {
    if (cart.length === 0) return;
    const lines = cart.map((l, i) => `${i + 1}. ${l.name} | Size: ${l.size} | Colour: ${l.color} | Qty: ${l.qty} | ₹${l.price * l.qty}`).join("%0A");
    const msg = `Hi ${SHOP_NAME}! I'd like to order:%0A${lines}%0A%0ATotal: ₹${cartTotal}%0APlease confirm availability.`;
    window.open(`https://wa.me/${waLink("").split("text=")[0].split("wa.me/")[1]}?text=${msg}`.replace(/\/\?text=/, "?text="), "_blank");
  };

  const payOnline = async () => {
    if (cart.length === 0) return;
    setPlacing(true);
    try {
      const { data } = await api.post("/payments/create-order", { amount: cartTotal });

      const rzp = new window.Razorpay({
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        order_id: data.orderId,
        name: SHOP_NAME,
        description: "Order payment",
        theme: { color: "#7C6CFF" },
        prefill: { name: user?.name || "", email: user?.email || "", contact: user?.phone || "" },
        handler: async (response) => {
          try {
            await api.post("/payments/verify", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              items: cart.map((c) => ({ product: c.productId, name: c.name, image: c.image, price: c.price, size: c.size, color: c.color, qty: c.qty })),
              guestInfo: user ? undefined : { name: "Guest", phone: "" },
            });
            toast.success("Payment successful! Order placed.");
            clearCart();
            navigate(user ? "/orders" : "/");
          } catch (err) {
            toast.error("Payment could not be verified. Please contact us on WhatsApp.");
          }
        },
        modal: { ondismiss: () => setPlacing(false) },
      });
      rzp.open();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not start payment");
      setPlacing(false);
    }
  };

  const placeOrder = async (paymentMethod) => {
    if (cart.length === 0) return;
    setPlacing(true);
    try {
      await api.post("/orders", {
        items: cart.map((c) => ({ product: c.productId, name: c.name, image: c.image, price: c.price, size: c.size, color: c.color, qty: c.qty })),
        paymentMethod,
        guestInfo: user ? undefined : { name: "Guest", phone: "" },
      });
      toast.success("Order placed! We'll confirm shortly.");
      clearCart();
      navigate(user ? "/orders" : "/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not place order");
    } finally {
      setPlacing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center text-ivory">
        <div className="w-16 h-16 rounded-full glass-panel flex items-center justify-center mx-auto mb-4">
          <ShoppingBag size={26} className="text-muted" />
        </div>
        <p className="text-muted">Your cart is empty.</p>
        <Link to="/shop" className="inline-block mt-5 px-6 py-3 rounded-full btn-gradient font-semibold text-sm">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 text-ivory">
      <h1 className="font-display font-bold text-2xl mb-6">Your Cart</h1>
      <div className="space-y-4">
        <AnimatePresence initial={false}>
          {cart.map((l, i) => (
            <motion.div
              key={`${l.productId}-${l.size}-${l.color}`}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="flex gap-4 rounded-2xl glass-card p-3"
            >
              <img src={l.image} alt={l.name} className="w-20 h-24 object-cover rounded-lg" />
              <div className="flex-1">
                <p className="font-semibold text-sm">{l.name}</p>
                <p className="text-xs text-muted">{l.size} · {l.color}</p>
                <div className="flex items-center gap-2 mt-2">
                  <button onClick={() => updateQty(i, l.qty - 1)} className="px-2 py-1 glass-panel rounded" aria-label="Decrease quantity">-</button>
                  <span className="w-6 text-center text-sm">{l.qty}</span>
                  <button onClick={() => updateQty(i, l.qty + 1)} className="px-2 py-1 glass-panel rounded" aria-label="Increase quantity">+</button>
                  <button onClick={() => removeFromCart(i)} className="ml-auto text-red-400 hover:text-red-300 transition-colors" aria-label="Remove item"><Trash2 size={16} /></button>
                </div>
              </div>
              <p className="font-semibold text-sm gradient-text">₹{l.price * l.qty}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="rounded-2xl glass-card p-5 mt-6">
        <div className="flex justify-between text-sm text-muted">
          <span>Subtotal</span><span>₹{cartTotal}</span>
        </div>
        <div className="flex justify-between text-lg font-bold mt-2">
          <span>Total</span><span className="gradient-text">₹{cartTotal}</span>
        </div>
      </div>

      <div className="flex flex-col gap-3 mt-6">
        <button onClick={whatsappCheckout} className="w-full py-3 rounded-full bg-[#25D366] text-black font-semibold text-sm flex items-center justify-center gap-2 hover:brightness-105 transition">
          <MessageCircle size={16} /> Checkout via WhatsApp
        </button>
        <button disabled={placing} onClick={payOnline} className="w-full py-3 rounded-full btn-gradient font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-50">
          <CreditCard size={16} /> {placing ? "Opening payment…" : "Pay Online — Razorpay / UPI"}
        </button>
        <button disabled={placing} onClick={() => placeOrder("COD")} className="w-full py-3 rounded-full glass-panel border border-white/20 font-semibold text-sm disabled:opacity-50 hover:border-violet/50 transition-colors">
          {placing ? "Placing order…" : "Place Order — Cash on Delivery"}
        </button>
      </div>
    </div>
  );
}
