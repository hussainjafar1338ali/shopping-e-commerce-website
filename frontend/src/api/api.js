import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("mr_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;

export const SHOP_NAME = "Muskan & Raj Fashion Clothes Center";
export const ADDRESS = "Palhana Road, Opposite Murtganj Market, Murtganj, Kaushambi, Uttar Pradesh";
export const MAPS_LINK = "https://maps.app.goo.gl/WaEBvaP4CSs8iYgQ9?g_st=ac";
export const MAPS_EMBED = "https://www.google.com/maps?q=" + encodeURIComponent(ADDRESS) + "&output=embed";
export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || "917752959496";

export function waLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function orderOnWhatsApp(product) {
  const msg = `Hello ${SHOP_NAME}, I want to order this product: ${product.name} (₹${product.finalPrice ?? product.price}).`;
  window.open(waLink(msg), "_blank");
}
