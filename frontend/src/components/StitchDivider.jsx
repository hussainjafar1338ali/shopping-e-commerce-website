import React from "react";
import { motion } from "framer-motion";

// Signature brand element: a stitched thread line that "sews" itself in on
// scroll, drawn with a moving blue -> violet -> cyan gradient. Nods to the
// store's tailoring roots while carrying the premium palette.
export default function StitchDivider() {
  return (
    <div className="flex items-center justify-center py-10" aria-hidden="true">
      <svg width="220" height="16" viewBox="0 0 220 16" className="overflow-visible">
        <defs>
          <linearGradient id="stitchGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3E6DF5" />
            <stop offset="55%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0 8 Q 10 0, 20 8 T 40 8 T 60 8 T 80 8 T 100 8 T 120 8 T 140 8 T 160 8 T 180 8 T 200 8 T 220 8"
          fill="none"
          stroke="url(#stitchGrad)"
          strokeWidth="2"
          strokeDasharray="6 6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}
