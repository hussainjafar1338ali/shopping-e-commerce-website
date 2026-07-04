/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Legacy tokens remapped to the new premium palette so untouched
        // pages inherit the redesign automatically.
        ink: "#0B0F19",
        ivory: "#F4F6FB",
        gold: "#7C6CFF",
        royal: "#22D3EE",

        // New semantic tokens for the premium glass system
        base: "#0B0F19",
        surface: "#101426",
        panel: "#11152A",
        panel2: "#161B33",
        muted: "#8992AC",
        primary: {
          DEFAULT: "#3E6DF5",
          light: "#6C8CFF",
        },
        violet: {
          DEFAULT: "#8B5CF6",
          light: "#A78BFA",
        },
        cyan: {
          DEFAULT: "#22D3EE",
          light: "#67E8F9",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        utility: ["Poppins", "sans-serif"],
      },
      backgroundImage: {
        "grad-primary": "linear-gradient(135deg, #3E6DF5 0%, #8B5CF6 55%, #22D3EE 100%)",
        "grad-primary-soft": "linear-gradient(135deg, rgba(62,109,245,0.18) 0%, rgba(139,92,246,0.18) 55%, rgba(34,211,238,0.18) 100%)",
        "grad-mesh": "radial-gradient(at 20% 20%, rgba(62,109,245,0.35) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(139,92,246,0.30) 0px, transparent 50%), radial-gradient(at 80% 90%, rgba(34,211,238,0.25) 0px, transparent 50%)",
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(124,108,255,0.45)",
        "glow-cyan": "0 0 40px -8px rgba(34,211,238,0.4)",
        card: "0 8px 30px -12px rgba(0,0,0,0.6)",
      },
      keyframes: {
        shimmer: { "0%": { backgroundPosition: "-700px 0" }, "100%": { backgroundPosition: "700px 0" } },
        float: { "0%,100%": { transform: "translateY(0px)" }, "50%": { transform: "translateY(-10px)" } },
        "gradient-move": { "0%,100%": { backgroundPosition: "0% 50%" }, "50%": { backgroundPosition: "100% 50%" } },
        "stitch-draw": { "0%": { strokeDashoffset: 400 }, "100%": { strokeDashoffset: 0 } },
      },
      animation: {
        shimmer: "shimmer 1.8s infinite linear",
        float: "float 5s ease-in-out infinite",
        "gradient-move": "gradient-move 6s ease infinite",
      },
    },
  },
  plugins: [],
};
