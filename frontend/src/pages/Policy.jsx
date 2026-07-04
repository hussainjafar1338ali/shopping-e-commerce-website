import React from "react";
import { useParams } from "react-router-dom";
import { SHOP_NAME } from "../api/api.js";

const CONTENT = {
  privacy: { title: "Privacy Policy", body: `${SHOP_NAME} collects only the information needed to process your order (name, phone, address) and never sells your data to third parties.` },
  terms: { title: "Terms & Conditions", body: "By using this website you agree to shop in good faith. Prices and availability are subject to change without notice." },
  shipping: { title: "Shipping Policy", body: "Orders placed via the website or WhatsApp are typically dispatched within 2-3 business days from Murtganj, Kaushambi." },
  returns: { title: "Return Policy", body: "Unused items with tags intact can be exchanged within 7 days of purchase at our store. Contact us on WhatsApp to start an exchange." },
};

export default function Policy() {
  const { slug } = useParams();
  const c = CONTENT[slug] || { title: "Not Found", body: "This page does not exist." };
  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-ivory">
      <h1 className="font-display font-bold text-2xl mb-4">{c.title}</h1>
      <p className="text-neutral-300 leading-relaxed">{c.body}</p>
    </div>
  );
}
