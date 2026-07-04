import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import api from "../api/api.js";

export default function ProductsList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api.get("/products?includeHidden=true&limit=100").then((res) => setItems(res.data.items)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const remove = async (id) => {
    if (!window.confirm("Delete this product? This cannot be undone.")) return;
    await api.delete(`/products/${id}`);
    toast.success("Product deleted");
    load();
  };

  const toggleVisibility = async (id) => {
    await api.patch(`/products/${id}/visibility`);
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-display font-bold text-2xl">Products</h1>
        <Link to="/admin/products/new" className="flex items-center gap-2 px-4 py-2 rounded-full bg-gold text-black text-sm font-semibold">
          <Plus size={16} /> Add Product
        </Link>
      </div>

      {loading ? <p className="text-neutral-400 text-sm">Loading…</p> : (
        <div className="border border-white/10 rounded-xl overflow-x-auto">
          <table className="w-full text-sm min-w-[700px]">
            <thead className="bg-white/5">
              <tr>
                <th className="text-left p-3">Image</th><th className="text-left p-3">Name</th><th className="text-left p-3">Category</th>
                <th className="text-left p-3">Price</th><th className="text-left p-3">Stock</th><th className="text-left p-3">Visible</th><th className="text-left p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((p) => (
                <tr key={p._id} className="border-t border-white/10">
                  <td className="p-3"><img src={p.images?.[0]?.url || "https://picsum.photos/seed/ph/80/100"} alt="" className="w-10 h-12 object-cover rounded" /></td>
                  <td className="p-3 max-w-[200px] truncate">{p.name}</td>
                  <td className="p-3">{p.category}</td>
                  <td className="p-3">₹{p.finalPrice ?? p.price}</td>
                  <td className="p-3">{p.stock === 0 ? <span className="text-red-400">Out</span> : p.stock}</td>
                  <td className="p-3">
                    <button onClick={() => toggleVisibility(p._id)}>{p.isVisible ? <Eye size={16} className="text-green-400" /> : <EyeOff size={16} className="text-neutral-500" />}</button>
                  </td>
                  <td className="p-3 flex gap-3">
                    <Link to={`/admin/products/${p._id}`}><Pencil size={16} className="text-gold" /></Link>
                    <button onClick={() => remove(p._id)}><Trash2 size={16} className="text-red-400" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
