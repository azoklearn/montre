import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#000000",
        ivory: "#ffffff",
        steel: {
          50: "#f6f6f6",
          100: "#e8e8e8",
          200: "#cfcfcf",
          300: "#a8a8a8",
          400: "#858585",
          500: "#5e5e5e",
          700: "#262626",
          900: "#090909"
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"]
      },
      opacity: {
        8: "0.08",
        12: "0.12",
        14: "0.14",
        16: "0.16",
        18: "0.18",
        24: "0.24",
        28: "0.28",
        34: "0.34",
        36: "0.36",
        38: "0.38",
        42: "0.42",
        44: "0.44",
        46: "0.46",
        52: "0.52",
        54: "0.54",
        55: "0.55",
        56: "0.56",
        58: "0.58",
        62: "0.62",
        64: "0.64",
        66: "0.66",
        68: "0.68",
        72: "0.72",
        88: "0.88",
        92: "0.92"
      },
      boxShadow: {
        metal: "0 24px 90px rgba(255,255,255,0.08), inset 0 1px 0 rgba(255,255,255,0.18)",
        glow: "0 0 45px rgba(255,255,255,0.13)"
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.32,0.72,0,1)"
      },
      keyframes: {
        shimmer: {
          "0%": { transform: "translateX(-110%)" },
          "100%": { transform: "translateX(110%)" }
        },
        floatSlow: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-18px,0)" }
        },
        smoke: {
          "0%": { transform: "translate3d(-6%,8%,0) scale(1)", opacity: "0" },
          "35%": { opacity: "0.24" },
          "100%": { transform: "translate3d(9%,-10%,0) scale(1.18)", opacity: "0" }
        },
        ringSpin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" }
        },
        grainShift: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "25%": { transform: "translate3d(-1%,1%,0)" },
          "50%": { transform: "translate3d(1%,-1%,0)" },
          "75%": { transform: "translate3d(-1%,-1%,0)" }
        }
      },
      animation: {
        shimmer: "shimmer 2.8s cubic-bezier(0.32,0.72,0,1) infinite",
        floatSlow: "floatSlow 7s cubic-bezier(0.32,0.72,0,1) infinite",
        smoke: "smoke 9s cubic-bezier(0.32,0.72,0,1) infinite",
        ringSpin: "ringSpin 30s linear infinite",
        grainShift: "grainShift 1.4s steps(2) infinite"
      }
    }
  },
  plugins: []
};

export default config;
