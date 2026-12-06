/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-pjs)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        // Theme B — Dark Cyber
        brand: {
          50: "#ccfbf1",
          100: "#99f6e4",
          200: "#67e8f9",
          300: "#22d3ee",
          400: "#06b6d4",
          500: "#0891b2",
          600: "#0e7490",
          700: "#155e75",
          800: "#164e63",
          900: "#083344",
          950: "#022434",
        },
        brand2: {
          400: "#c084fc",
          500: "#a855f7",
          600: "#9333ea",
          700: "#7e22ce",
        },
        accent: {
          100: "#d1fae5",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
          900: "#064e3b",
        },
        slate: {
          900: "#0f172a",
          950: "#020617",
        },
        // Semantic dark surface colors
        surface: {
          DEFAULT: "#0f172a",
          elevated: "#1e293b",
        },
      },
      animation: {
        "fade-in": "fadeIn 0.7s ease-out forwards",
        "slide-up": "slideUp 0.7s ease-out forwards",
        "float": "float 6s ease-in-out infinite",
        "gradient-x": "gradientX 10s ease infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "neon-pulse": "neonPulse 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(30px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        gradientX: {
          "0%, 100%": { "background-position": "0% 50%" },
          "50%": { "background-position": "100% 50%" },
        },
        neonPulse: {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, #22d3ee 0%, #a855f7 50%, #ec4899 100%)",
        "gradient-deep": "linear-gradient(135deg, #020617 0%, #0f172a 50%, #1e293b 100%)",
        "gradient-cyber": "radial-gradient(circle at 50% 0%, rgba(34,211,238,0.15), transparent 50%)",
      },
      backgroundSize: {
        "gradient-200": "200% 200%",
      },
      boxShadow: {
        "soft": "0 20px 40px -12px rgba(2, 6, 23, 0.55)",
        "soft-dark": "0 20px 40px -12px rgba(0, 0, 0, 0.7)",
        "glow": "0 0 40px -12px rgba(34, 211, 238, 0.35)",
        "glow-violet": "0 0 40px -12px rgba(168, 85, 247, 0.3)",
        "card-hover": "0 24px 48px -12px rgba(34, 211, 238, 0.18)",
      },
      borderRadius: {
        "xl": "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      transitionTimingFunction: {
        "bounce": "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
      },
    },
  },
  plugins: [],
};
