import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, Package, ShoppingCart, Image, Boxes, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

const LINKS = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { to: "/admin/inventory", label: "Inventory", icon: Boxes },
  { to: "/admin/banners", label: "Banners", icon: Image },
];

export default function AdminLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-ink text-ivory flex">
      <aside className="w-60 shrink-0 border-r border-white/10 p-5 flex flex-col">
        <span className="font-display font-bold gold-text mb-8">MUSKAN &amp; RAJ Admin</span>
        <nav className="flex flex-col gap-1">
          {LINKS.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${isActive ? "bg-gold text-black" : "hover:bg-white/5"}`}>
              <Icon size={16} /> {label}
            </NavLink>
          ))}
        </nav>
        <button onClick={() => { logout(); navigate("/admin/login"); }} className="mt-auto flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-300 hover:bg-white/5">
          <LogOut size={16} /> Logout
        </button>
      </aside>
      <main className="flex-1 p-6 sm:p-8 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
}
