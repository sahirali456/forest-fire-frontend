/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cyber: {
          black: "#0a0a0f",
          dark: "#12121a",
          panel: "#1a1a24",
          border: "#2a2a3a",
          orange: "#ff6b2b",
          red: "#ff2d2d",
          glow: "#ff4500",
        },
      },
      fontFamily: {
        display: ["Orbitron", "sans-serif"],
        body: ["Rajdhani", "sans-serif"],
      },
      boxShadow: {
        neon: "0 0 20px rgba(255, 107, 43, 0.35)",
        "neon-strong": "0 0 40px rgba(255, 45, 45, 0.5)",
      },
      animation: {
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        scan: "scanLine 2s linear infinite",
        flicker: "flicker 3s ease-in-out infinite",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(255, 107, 43, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(255, 45, 45, 0.6)" },
        },
        scanLine: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(400%)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.85" },
          "52%": { opacity: "1" },
          "54%": { opacity: "0.9" },
        },
      },
    },
  },
  plugins: [],
};