import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { navy: "#111111", gold: "#F5C400", ink: "#172033" } } },
  plugins: []
};
export default config;
