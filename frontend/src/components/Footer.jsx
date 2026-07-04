import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Send } from "lucide-react";
import { waLink, SHOP_NAME } from "../api/api.js";

const SOCIALS = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Facebook, label: "Facebook", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 pt-16 pb-8 text-ivory bg-base overflow-hidden">
      {/* ambient gradient glow, kept subtle */}
      <div className="pointer-events-none absolute -bottom-40 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-grad-primary opacity-10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <span className="font-display font-bold text-lg gradient-text">MUSKAN &amp; RAJ</span>
          <p className="text-sm mt-3 max-w-xs text-muted">
            A trusted family fashion store in Murtganj, Kaushambi — premium clothing for the whole family.
          </p>
          <div className="flex gap-3 mt-5">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 rounded-full glass-panel flex items-center justify-center hover:border-violet/60 hover:text-violet-light transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
            <a
              href={waLink("Hi! I found you through your website.")}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="w-9 h-9 rounded-full glass-panel flex items-center justify-center hover:border-cyan/60 hover:text-cyan transition-colors"
            >
              <Send size={16} />
            </a>
          </div>
        </div>
        <div>
          <p className="font-display font-semibold mb-3 text-sm">Company</p>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link to="/about" className="hover:text-violet-light transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-violet-light transition-colors">Contact</Link></li>
            <li><Link to="/faq" className="hover:text-violet-light transition-colors">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-display font-semibold mb-3 text-sm">Policies</p>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link to="/policies/privacy" className="hover:text-violet-light transition-colors">Privacy Policy</Link></li>
            <li><Link to="/policies/terms" className="hover:text-violet-light transition-colors">Terms &amp; Conditions</Link></li>
            <li><Link to="/policies/shipping" className="hover:text-violet-light transition-colors">Shipping Policy</Link></li>
            <li><Link to="/policies/returns" className="hover:text-violet-light transition-colors">Return Policy</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-display font-semibold mb-3 text-sm">Store Hours</p>
          <p className="text-sm text-muted">Mon – Sun<br />9:00 AM – 9:00 PM</p>
        </div>
      </div>
      <p className="relative text-center text-xs mt-12 text-muted/70">© {new Date().getFullYear()} {SHOP_NAME}. All rights reserved.</p>
    </footer>
  );
}
