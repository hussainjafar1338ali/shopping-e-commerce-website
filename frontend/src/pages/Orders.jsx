import React, { useEffect, useState } from "react";
import api from "../api/api.js";

const STATUS_COLORS = {
  placed: "bg-neutral-500", confirmed: "bg-blue-500", packed: "bg-purple-500",
  shipped: "bg-amber-500", delivered: "bg-green-500", cancelled: "bg-red-500",
};

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => { api.get("/orders/mine").then((res) => setOrders(res.data)).catch(() => {}); }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 text-ivory">
      <h1 className="font-display font-bold text-2xl mb-6">My Orders</h1>
      {orders.length === 0 ? (
        <p className="text-neutral-400 text-sm">No orders yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o._id} className="border border-white/10 rounded-xl p-4">
              <div className="flex justify-between items-center mb-2">
                <p className="text-sm font-semibold">Order #{o._id.slice(-6).toUpperCase()}</p>
                <span className={`text-xs text-white px-2 py-1 rounded-full ${STATUS_COLORS[o.status]}`}>{o.status}</span>
              </div>
              <p className="text-xs text-neutral-400">{new Date(o.createdAt).toLocaleDateString()} · {o.items.length} item(s) · ₹{o.totalAmount}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
