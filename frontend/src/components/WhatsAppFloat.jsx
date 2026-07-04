import React from "react";
import { MessageCircle } from "lucide-react";
import { waLink, SHOP_NAME } from "../api/api.js";

export default function WhatsAppFloat() {
  return (
    <a
      href={waLink(`Hi ${SHOP_NAME}! I'd like to place an order.`)}
      target="_blank" rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 bg-[#25D366] text-black rounded-full p-4 shadow-lg hover:scale-110 transition-transform"
      aria-label="Order on WhatsApp"
    >
      <MessageCircle size={24} />
    </a>
  );
}
