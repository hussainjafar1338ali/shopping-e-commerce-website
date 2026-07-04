import React from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate, Link } from "react-router-dom";

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="max-w-md mx-auto px-4 py-16 text-ivory">
      <h1 className="font-display font-bold text-2xl mb-6">My Profile</h1>
      <div className="space-y-2 mb-8">
        <p><span className="text-neutral-400">Name:</span> {user?.name}</p>
        <p><span className="text-neutral-400">Email:</span> {user?.email}</p>
        <p><span className="text-neutral-400">Phone:</span> {user?.phone || "—"}</p>
      </div>
      <Link to="/orders" className="block w-full text-center py-3 rounded-full border border-white/20 font-semibold text-sm mb-3">My Orders</Link>
      <button onClick={() => { logout(); navigate("/"); }} className="w-full py-3 rounded-full bg-red-500/20 text-red-300 font-semibold text-sm">Logout</button>
    </div>
  );
}
