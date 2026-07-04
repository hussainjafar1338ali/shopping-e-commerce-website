import React from "react";
import { SHOP_NAME } from "../api/api.js";

export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-ivory">
      <h1 className="font-display font-bold text-3xl mb-4">About {SHOP_NAME}</h1>
      <p className="text-neutral-300 leading-relaxed">
        {SHOP_NAME} is a family-run fashion store in Murtganj, Kaushambi, dressing generations of local
        customers in premium, affordable clothing for Men, Women, Boys, Girls and Kids. From daily wear to
        wedding and party collections, every piece is chosen with the same care we'd want for our own family.
      </p>
    </div>
  );
}
