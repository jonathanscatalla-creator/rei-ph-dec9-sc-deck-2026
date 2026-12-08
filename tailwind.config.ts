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
        rei: {
          cream: "#FDF8F0",
          navy: "#192B41",
          slate: "#475569",
          blue: "#004FFF",
          teal: "#006D77",
          green: "#72D600",
          ochre: "#A67A41",
          border: "#E2E8F0",
        },
      },
      fontFamily: {
        display: ["var(--font-barlow)", "Barlow", "sans-serif"],
        sans: ["var(--font-nunito-sans)", "Nunito Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
