import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/api.js";

const STATUSES = ["placed", "confirmed", "packed", "shipped", "delivered", "cancelled"];

export default function OrdersList() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("");

  const load = () => api.get(`/orders${filter ? `?status=${filter}` : ""}`).then((res) => setOrders(res.data));
  useEffect(load, [filter]);

  const updateStatus = async (id, status) => {
    await api.patch(`/orders/${id}/status`, { status });
    toast.success("Order updated");
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-display font-bold text-2xl">Orders</h1>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="px-3 py-2 rounded-full border border-white/15 bg-transparent text-xs font-semibold">
          <option value="">All Statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div className="space-y-4">
        {orders.map((o) => (
          <div key={o._id} className="border border-white/10 rounded-xl p-4">
            <div className="flex flex-wrap justify-between gap-2 mb-2">
              <div>
                <p className="text-sm font-semibold">Order #{o._id.slice(-6).toUpperCase()} — {o.user?.name || o.guestInfo?.name || "Guest"}</p>
                <p className="text-xs text-neutral-400">{o.user?.phone || o.guestInfo?.phone || "—"} · {new Date(o.createdAt).toLocaleString()}</p>
              </div>
              <select value={o.status} onChange={(e) => updateStatus(o._id, e.target.value)} className="px-3 py-1.5 rounded-full border border-white/15 bg-transparent text-xs font-semibold h-fit capitalize">
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <ul className="text-xs text-neutral-300 space-y-1 mb-2">
              {o.items.map((it, i) => <li key={i}>{it.name} — {it.size}/{it.color} × {it.qty} = ₹{it.price * it.qty}</li>)}
            </ul>
            <p className="text-sm font-bold">Total: ₹{o.totalAmount} · {o.paymentMethod}</p>
          </div>
        ))}
        {orders.length === 0 && <p className="text-neutral-400 text-sm">No orders found.</p>}
      </div>
    </div>
  );
}
