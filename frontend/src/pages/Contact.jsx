import React from "react";
import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";
import { SHOP_NAME, ADDRESS, MAPS_LINK, MAPS_EMBED, waLink } from "../api/api.js";

export default function Contact() {
  return (
    <div className="py-16 text-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
        <div>
          <p className="text-xs tracking-[0.3em] uppercase font-semibold mb-3 text-gold">Visit Us</p>
          <h1 className="font-display font-bold text-3xl mb-6">{SHOP_NAME}</h1>
          <div className="space-y-5">
            <div className="flex gap-3">
              <MapPin size={20} className="text-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">{ADDRESS}</p>
                <a href={MAPS_LINK} target="_blank" rel="noreferrer" className="text-sm text-gold underline underline-offset-2">Open in Google Maps</a>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock size={20} className="text-gold shrink-0 mt-0.5" />
              <div><p className="font-semibold">Monday – Sunday</p><p className="text-neutral-400">9:00 AM – 9:00 PM</p></div>
            </div>
            <div className="flex gap-3">
              <Phone size={20} className="text-gold shrink-0 mt-0.5" />
              <p className="font-semibold">+91 77529 59496</p>
            </div>
          </div>
          <a href={waLink(`Hi ${SHOP_NAME}! I'd like to visit your store / ask about a product.`)} target="_blank" rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] text-black font-semibold text-sm">
            <MessageCircle size={17} /> Chat on WhatsApp
          </a>
        </div>
        <div className="rounded-2xl overflow-hidden border border-white/10 min-h-[320px]">
          <iframe title="Store location" src={MAPS_EMBED} className="w-full h-full min-h-[320px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </div>
  );
}
