/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Sora", "sans-serif"],
        mono: ["Space Mono", "monospace"],
      },
      colors: {
        ink: {
          900: "#0b1020",
          800: "#111834",
          700: "#161f40",
        },
        mist: "#e6edf7",
        accent: "#4f7cff",
        accentWarm: "#7a5cff",
      },
      boxShadow: {
        glow: "0 0 40px rgba(79, 124, 255, 0.25)",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
