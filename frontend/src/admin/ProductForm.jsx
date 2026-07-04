import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { UploadCloud, Camera, X, Plus } from "lucide-react";
import toast from "react-hot-toast";
import api from "../api/api.js";

const CATEGORIES = ["Men", "Women", "Boys", "Girls", "Kids", "Party Wear"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const TAGS = ["New Arrival", "Trending", "Best Seller", "Sale"];
const DEFAULT_COLOR = { name: "", hex: "#000000" };

const emptyForm = {
  name: "", brand: "Muskan & Raj", description: "", category: "Men",
  price: "", discountPercent: 0, sizes: [], colors: [], fabric: "",
  stock: 0, lowStockThreshold: 5, tags: [], isVisible: true,
  images: [], videos: [],
};

export default function ProductForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  useEffect(() => {
    if (isEdit) api.get(`/products/${id}`).then((res) => setForm({ ...emptyForm, ...res.data }));
  }, [id]);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const toggleArrayItem = (key, value) => {
    setForm((f) => ({
      ...f,
      [key]: f[key].includes(value) ? f[key].filter((v) => v !== value) : [...f[key], value],
    }));
  };

  const addColor = () => setForm((f) => ({ ...f, colors: [...f.colors, { ...DEFAULT_COLOR }] }));
  const updateColor = (i, key, val) => setForm((f) => ({ ...f, colors: f.colors.map((c, idx) => idx === i ? { ...c, [key]: val } : c) }));
  const removeColor = (i) => setForm((f) => ({ ...f, colors: f.colors.filter((_, idx) => idx !== i) }));

  // Handles files from: file picker (laptop/mobile), drag-drop, or camera capture input.
  // Files are uploaded to the backend, which streams them to Cloudinary
  // (auto-compressed via quality:auto / format:auto).
  const uploadFiles = async (fileList) => {
    const files = Array.from(fileList);
    if (files.length === 0) return;
    setUploading(true);
    try {
      const data = new FormData();
      files.forEach((f) => data.append("files", f));
      const res = await api.post("/upload", data, { headers: { "Content-Type": "multipart/form-data" } });
      const images = res.data.files.filter((f) => f.type === "image");
      const videos = res.data.files.filter((f) => f.type === "video");
      setForm((f) => ({ ...f, images: [...f.images, ...images], videos: [...f.videos, ...videos] }));
      toast.success(`${res.data.files.length} file(s) uploaded`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (i) => setForm((f) => ({ ...f, images: f.images.filter((_, idx) => idx !== i) }));
  const removeVideo = (i) => setForm((f) => ({ ...f, videos: f.videos.filter((_, idx) => idx !== i) }));

  const onDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    uploadFiles(e.dataTransfer.files);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (form.images.length === 0) { toast.error("Add at least one product image"); return; }
    try {
      const payload = { ...form, price: Number(form.price), discountPercent: Number(form.discountPercent), stock: Number(form.stock) };
      if (isEdit) await api.put(`/products/${id}`, payload);
      else await api.post("/products", payload);
      toast.success(isEdit ? "Product updated" : "Product created");
      navigate("/admin/products");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save product");
    }
  };

  return (
    <form onSubmit={submit} className="max-w-3xl">
      <h1 className="font-display font-bold text-2xl mb-6">{isEdit ? "Edit Product" : "Add Product"}</h1>

      {/* MEDIA UPLOAD */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        className={`border-2 border-dashed rounded-2xl p-8 text-center mb-3 ${dragOver ? "border-gold bg-gold/5" : "border-white/20"}`}
      >
        <UploadCloud size={28} className="mx-auto mb-2 text-gold" />
        <p className="text-sm mb-3">Drag &amp; drop images or videos here</p>
        <div className="flex justify-center gap-3">
          <button type="button" onClick={() => fileInputRef.current.click()} className="px-4 py-2 rounded-full border border-white/20 text-xs font-semibold">
            Choose Files
          </button>
          <button type="button" onClick={() => cameraInputRef.current.click()} className="px-4 py-2 rounded-full border border-white/20 text-xs font-semibold flex items-center gap-1.5">
            <Camera size={14} /> Use Camera
          </button>
        </div>
        <input ref={fileInputRef} type="file" multiple accept="image/*,video/*" hidden onChange={(e) => uploadFiles(e.target.files)} />
        <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" hidden onChange={(e) => uploadFiles(e.target.files)} />
        {uploading && <p className="text-xs text-gold mt-3">Uploading &amp; compressing…</p>}
      </div>

      {(form.images.length > 0 || form.videos.length > 0) && (
        <div className="flex flex-wrap gap-3 mb-6">
          {form.images.map((img, i) => (
            <div key={i} className="relative w-20 h-24">
              <img src={img.url} alt="" className="w-full h-full object-cover rounded-lg" />
              <button type="button" onClick={() => removeImage(i)} className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1"><X size={10} /></button>
            </div>
          ))}
          {form.videos.map((v, i) => (
            <div key={i} className="relative w-20 h-24 bg-black rounded-lg flex items-center justify-center">
              <span className="text-[10px] text-neutral-400">Video</span>
              <button type="button" onClick={() => removeVideo(i)} className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1"><X size={10} /></button>
            </div>
          ))}
        </div>
      )}

      {/* BASIC FIELDS */}
      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <input required placeholder="Product name" value={form.name} onChange={(e) => set("name", e.target.value)} className="px-4 py-3 rounded-xl bg-white/5 border border-white/15 outline-none sm:col-span-2" />
        <input placeholder="Brand" value={form.brand} onChange={(e) => set("brand", e.target.value)} className="px-4 py-3 rounded-xl bg-white/5 border border-white/15 outline-none" />
        <select value={form.category} onChange={(e) => set("category", e.target.value)} className="px-4 py-3 rounded-xl bg-white/5 border border-white/15 outline-none">
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <input required type="number" min="0" placeholder="Price (₹)" value={form.price} onChange={(e) => set("price", e.target.value)} className="px-4 py-3 rounded-xl bg-white/5 border border-white/15 outline-none" />
        <input type="number" min="0" max="90" placeholder="Discount %" value={form.discountPercent} onChange={(e) => set("discountPercent", e.target.value)} className="px-4 py-3 rounded-xl bg-white/5 border border-white/15 outline-none" />
        <input type="number" min="0" placeholder="Stock quantity" value={form.stock} onChange={(e) => set("stock", e.target.value)} className="px-4 py-3 rounded-xl bg-white/5 border border-white/15 outline-none" />
        <input type="number" min="0" placeholder="Low stock alert threshold" value={form.lowStockThreshold} onChange={(e) => set("lowStockThreshold", e.target.value)} className="px-4 py-3 rounded-xl bg-white/5 border border-white/15 outline-none" />
        <input placeholder="Fabric (e.g. Cotton, Silk blend)" value={form.fabric} onChange={(e) => set("fabric", e.target.value)} className="px-4 py-3 rounded-xl bg-white/5 border border-white/15 outline-none sm:col-span-2" />
        <textarea placeholder="Description" value={form.description} onChange={(e) => set("description", e.target.value)} rows={3} className="px-4 py-3 rounded-xl bg-white/5 border border-white/15 outline-none sm:col-span-2" />
      </div>

      {/* SIZES */}
      <p className="text-xs font-semibold uppercase tracking-wide mb-2">Available Sizes</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {SIZES.map((s) => (
          <button key={s} type="button" onClick={() => toggleArrayItem("sizes", s)} className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${form.sizes.includes(s) ? "bg-gold text-black border-gold" : "border-white/20"}`}>{s}</button>
        ))}
      </div>

      {/* COLORS */}
      <p className="text-xs font-semibold uppercase tracking-wide mb-2">Available Colors</p>
      <div className="space-y-2 mb-2">
        {form.colors.map((c, i) => (
          <div key={i} className="flex items-center gap-2">
            <input type="color" value={c.hex} onChange={(e) => updateColor(i, "hex", e.target.value)} className="w-9 h-9 rounded bg-transparent" />
            <input placeholder="Color name" value={c.name} onChange={(e) => updateColor(i, "name", e.target.value)} className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/15 outline-none text-sm" />
            <button type="button" onClick={() => removeColor(i)}><X size={16} className="text-red-400" /></button>
          </div>
        ))}
      </div>
      <button type="button" onClick={addColor} className="flex items-center gap-1.5 text-xs font-semibold text-gold mb-6"><Plus size={14} /> Add Color</button>

      {/* TAGS */}
      <p className="text-xs font-semibold uppercase tracking-wide mb-2">Badges</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {TAGS.map((t) => (
          <button key={t} type="button" onClick={() => toggleArrayItem("tags", t)} className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${form.tags.includes(t) ? "bg-gold text-black border-gold" : "border-white/20"}`}>{t}</button>
        ))}
      </div>

      {/* VISIBILITY */}
      <label className="flex items-center gap-2 mb-8 text-sm">
        <input type="checkbox" checked={form.isVisible} onChange={(e) => set("isVisible", e.target.checked)} />
        Visible on storefront
      </label>

      <button type="submit" disabled={uploading} className="w-full sm:w-auto px-8 py-3 rounded-full bg-gold text-black font-semibold text-sm disabled:opacity-50">
        {isEdit ? "Save Changes" : "Create Product"}
      </button>
    </form>
  );
}
