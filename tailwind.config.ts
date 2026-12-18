import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#030407",
        obsidian: "#030407",
        neural: {
          DEFAULT: "#080D17",
          deep: "#080D17",
          graphite: "#151D29",
          cyan: "#00D9FF",
          blue: "#176BFF",
          violet: "#7955FF",
        },
        navy: "#080D17",
        panel: "rgba(8, 13, 23, 0.72)",
        electric: {
          DEFAULT: "#176BFF",
          glow: "#00D9FF",
          cyan: "#00D9FF",
          deep: "#176BFF",
        },
        quantum: {
          DEFAULT: "#7955FF",
        },
        silver: {
          DEFAULT: "#C8D5E0",
          bright: "#F2F5FA",
          muted: "#95A5B8",
          dim: "#5B6B7F",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      backgroundImage: {
        "radial-neural":
          "radial-gradient(ellipse at center, rgba(0, 217, 255, 0.12) 0%, rgba(23, 107, 255, 0.08) 34%, rgba(121, 85, 255, 0.05) 56%, transparent 74%)",
        "radial-electric":
          "radial-gradient(ellipse at center, rgba(23, 107, 255, 0.15) 0%, rgba(0, 217, 255, 0.06) 40%, transparent 72%)",
        "silver-gradient":
          "linear-gradient(135deg, #F2F5FA 0%, #C8D5E0 52%, #6E7E91 100%)",
      },
      boxShadow: {
        glass:
          "0 0 0 1px rgba(200, 213, 224, 0.11), 0 24px 64px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(242, 245, 250, 0.07)",
        "neural-glow":
          "0 0 36px -10px rgba(0, 217, 255, 0.36), 0 0 72px -18px rgba(121, 85, 255, 0.24)",
        "electric-glow":
          "0 0 40px -8px rgba(23, 107, 255, 0.42), 0 0 80px -20px rgba(0, 217, 255, 0.24)",
      },
      animation: {
        "float-slow": "floatSlow 8s ease-in-out infinite",
        "pulse-subtle": "pulseSubtle 4s ease-in-out infinite",
        "data-flow": "dataFlow 5s linear infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: "0.42" },
          "50%": { opacity: "0.88" },
        },
        dataFlow: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(220%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
