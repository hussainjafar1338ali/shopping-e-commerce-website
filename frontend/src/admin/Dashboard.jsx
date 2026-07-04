import React, { useEffect, useState } from "react";
import { Package, ShoppingCart, Users, IndianRupee, AlertTriangle } from "lucide-react";
import api from "../api/api.js";

function StatCard({ icon: Icon, label, value, warn }) {
  return (
    <div className={`rounded-2xl p-5 border ${warn ? "border-red-500/40 bg-red-500/10" : "border-white/10 bg-white/[0.04]"}`}>
      <Icon size={20} className={warn ? "text-red-400" : "text-gold"} />
      <p className="text-2xl font-bold mt-3">{value}</p>
      <p className="text-xs text-neutral-400 mt-1">{label}</p>
    </div>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => { api.get("/dashboard/stats").then((res) => setStats(res.data)); }, []);

  if (!stats) return <p className="text-neutral-400 text-sm">Loading dashboard…</p>;

  return (
    <div>
      <h1 className="font-display font-bold text-2xl mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <StatCard icon={Package} label="Total Products" value={stats.totalProducts} />
        <StatCard icon={AlertTriangle} label="Out of Stock" value={stats.outOfStock} warn={stats.outOfStock > 0} />
        <StatCard icon={ShoppingCart} label="Total Orders" value={stats.totalOrders} />
        <StatCard icon={Users} label="Customers" value={stats.totalUsers} />
        <StatCard icon={IndianRupee} label="Total Revenue" value={`₹${stats.totalRevenue.toLocaleString("en-IN")}`} />
      </div>

      <h2 className="font-display font-semibold text-lg mb-3">Orders by Status</h2>
      <div className="flex flex-wrap gap-3 mb-8">
        {stats.ordersByStatus.map((s) => (
          <div key={s._id} className="px-4 py-2 rounded-full border border-white/15 text-sm capitalize">{s._id}: <strong>{s.count}</strong></div>
        ))}
      </div>

      <h2 className="font-display font-semibold text-lg mb-3">Recent Orders</h2>
      <div className="border border-white/10 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-white/5"><tr>
            <th className="text-left p-3">Customer</th><th className="text-left p-3">Amount</th><th className="text-left p-3">Status</th><th className="text-left p-3">Date</th>
          </tr></thead>
          <tbody>
            {stats.recentOrders.map((o) => (
              <tr key={o._id} className="border-t border-white/10">
                <td className="p-3">{o.user?.name || "Guest"}</td>
                <td className="p-3">₹{o.totalAmount}</td>
                <td className="p-3 capitalize">{o.status}</td>
                <td className="p-3">{new Date(o.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
