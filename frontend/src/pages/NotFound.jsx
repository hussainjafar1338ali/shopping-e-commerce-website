import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center text-ivory">
      <h1 className="font-display font-bold text-3xl mb-3">404</h1>
      <p className="text-neutral-400 mb-6">This page doesn't exist.</p>
      <Link to="/" className="px-6 py-3 rounded-full bg-gold text-black font-semibold text-sm">Back to Home</Link>
    </div>
  );
}
