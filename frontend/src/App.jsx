import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppFloat from "./components/WhatsAppFloat.jsx";
import { RequireAuth, RequireAdmin } from "./components/ProtectedRoute.jsx";

import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Cart from "./pages/Cart.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Profile from "./pages/Profile.jsx";
import Orders from "./pages/Orders.jsx";
import Contact from "./pages/Contact.jsx";
import About from "./pages/About.jsx";
import Policy from "./pages/Policy.jsx";
import NotFound from "./pages/NotFound.jsx";

import AdminLogin from "./admin/AdminLogin.jsx";
import AdminLayout from "./admin/AdminLayout.jsx";
import Dashboard from "./admin/Dashboard.jsx";
import ProductsList from "./admin/ProductsList.jsx";
import ProductForm from "./admin/ProductForm.jsx";
import OrdersList from "./admin/OrdersList.jsx";
import Inventory from "./admin/Inventory.jsx";
import Banners from "./admin/Banners.jsx";

function StorefrontLayout({ children }) {
  return (
    <div className="bg-ink min-h-screen">
      <Navbar />
      {children}
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Admin routes (separate layout, no navbar/footer) */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<RequireAdmin><AdminLayout /></RequireAdmin>}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<ProductsList />} />
        <Route path="products/new" element={<ProductForm />} />
        <Route path="products/:id" element={<ProductForm />} />
        <Route path="orders" element={<OrdersList />} />
        <Route path="inventory" element={<Inventory />} />
        <Route path="banners" element={<Banners />} />
      </Route>

      {/* Storefront routes */}
      <Route path="/*" element={
        <StorefrontLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<RequireAuth><Profile /></RequireAuth>} />
            <Route path="/orders" element={<RequireAuth><Orders /></RequireAuth>} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="/policies/:slug" element={<Policy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </StorefrontLayout>
      } />
    </Routes>
  );
}
