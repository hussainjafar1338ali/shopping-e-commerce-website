import React, { useEffect, useRef, useState } from "react";
import { Trash2, UploadCloud } from "lucide-react";
import toast from "react-hot-toast";
import api from "../api/api.js";

export default function Banners() {
  const [banners, setBanners] = useState([]);
  const [form, setForm] = useState({ title: "", subtitle: "", linkUrl: "", image: null });
  const fileRef = useRef(null);

  const load = () => api.get("/banners/all").then((res) => setBanners(res.data));
  useEffect(load, []);

  const uploadImage = async (file) => {
    const data = new FormData();
    data.append("files", file);
    const res = await api.post("/upload", data, { headers: { "Content-Type": "multipart/form-data" } });
    setForm((f) => ({ ...f, image: res.data.files[0] }));
    toast.success("Image uploaded");
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.image) { toast.error("Upload a banner image first"); return; }
    await api.post("/banners", form);
    toast.success("Banner added");
    setForm({ title: "", subtitle: "", linkUrl: "", image: null });
    load();
  };

  const remove = async (id) => { await api.delete(`/banners/${id}`); load(); };

  return (
    <div>
      <h1 className="font-display font-bold text-2xl mb-6">Banners &amp; Offers</h1>

      <form onSubmit={submit} className="border border-white/10 rounded-xl p-5 mb-8 max-w-lg space-y-3">
        <button type="button" onClick={() => fileRef.current.click()} className="w-full border-2 border-dashed border-white/20 rounded-xl py-6 flex flex-col items-center gap-2 text-sm">
          <UploadCloud size={22} className="text-gold" />
          {form.image ? "Image ready — click to replace" : "Upload banner image"}
        </button>
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => e.target.files[0] && uploadImage(e.target.files[0])} />
        {form.image && <img src={form.image.url} alt="" className="w-full h-32 object-cover rounded-lg" />}
        <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 outline-none text-sm" />
        <input placeholder="Subtitle" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 outline-none text-sm" />
        <input placeholder="Link URL (optional)" value={form.linkUrl} onChange={(e) => setForm({ ...form, linkUrl: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 outline-none text-sm" />
        <button type="submit" className="px-6 py-2.5 rounded-full bg-gold text-black font-semibold text-sm">Add Banner</button>
      </form>

      <div className="grid sm:grid-cols-2 gap-4">
        {banners.map((b) => (
          <div key={b._id} className="border border-white/10 rounded-xl overflow-hidden">
            <img src={b.image?.url} alt={b.title} className="w-full h-32 object-cover" />
            <div className="p-3 flex justify-between items-center">
              <div><p className="text-sm font-semibold">{b.title}</p><p className="text-xs text-neutral-400">{b.subtitle}</p></div>
              <button onClick={() => remove(b._id)}><Trash2 size={16} className="text-red-400" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
