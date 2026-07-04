import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/api.js";

export default function Inventory() {
  const [data, setData] = useState(null);

  const load = () => api.get("/products/admin/inventory").then((res) => setData(res.data));
  useEffect(load, []);

  const updateStock = async (id, stock) => {
    await api.patch(`/products/${id}/stock`, { stock: Number(stock) });
    toast.success("Stock updated");
    load();
  };

  if (!data) return <p className="text-neutral-400 text-sm">Loading…</p>;

  return (
    <div>
      <h1 className="font-display font-bold text-2xl mb-6">Inventory</h1>
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="rounded-2xl p-5 border border-white/10 bg-white/[0.04]"><p className="text-2xl font-bold">{data.totalProducts}</p><p className="text-xs text-neutral-400 mt-1">Total Products</p></div>
        <div className="rounded-2xl p-5 border border-red-500/40 bg-red-500/10"><p className="text-2xl font-bold">{data.outOfStockCount}</p><p className="text-xs text-neutral-400 mt-1">Out of Stock</p></div>
        <div className="rounded-2xl p-5 border border-amber-500/40 bg-amber-500/10"><p className="text-2xl font-bold">{data.lowStockCount}</p><p className="text-xs text-neutral-400 mt-1">Low Stock</p></div>
      </div>

      <h2 className="font-display font-semibold text-lg mb-3">All Products</h2>
      <div className="border border-white/10 rounded-xl overflow-x-auto">
        <table className="w-full text-sm min-w-[500px]">
          <thead className="bg-white/5"><tr><th className="text-left p-3">Name</th><th className="text-left p-3">Category</th><th className="text-left p-3">Stock</th><th className="text-left p-3">Update</th></tr></thead>
          <tbody>
            {data.allProducts.map((p) => (
              <tr key={p._id} className="border-t border-white/10">
                <td className="p-3">{p.name}</td>
                <td className="p-3">{p.category}</td>
                <td className="p-3">{p.stock === 0 ? <span className="text-red-400 font-semibold">Out of stock</span> : p.stock <= p.lowStockThreshold ? <span className="text-amber-400 font-semibold">{p.stock} (low)</span> : p.stock}</td>
                <td className="p-3">
                  <input type="number" min="0" defaultValue={p.stock} onBlur={(e) => e.target.value !== String(p.stock) && updateStock(p._id, e.target.value)} className="w-20 px-2 py-1 rounded bg-white/5 border border-white/15 text-sm" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
