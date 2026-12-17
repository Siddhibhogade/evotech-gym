
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#14243C",
        gold: "#D4AF37",
        ink: "#172033"
      }
    }
  },
  plugins: []
};

export default config;
