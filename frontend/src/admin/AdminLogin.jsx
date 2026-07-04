import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext.jsx";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const user = await login(email, password);
      if (user.role !== "admin") { toast.error("This account is not an admin"); return; }
      navigate("/admin");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-ink text-ivory px-4">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4">
        <h1 className="font-display font-bold text-2xl text-center mb-2 gold-text">Admin Login</h1>
        <p className="text-center text-sm text-neutral-400 mb-4">Muskan &amp; Raj Fashion Clothes Center</p>
        <input type="email" required placeholder="Admin email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 outline-none" />
        <input type="password" required placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 outline-none" />
        <button type="submit" className="w-full py-3 rounded-full bg-gold text-black font-semibold text-sm">Login</button>
      </form>
    </div>
  );
}
