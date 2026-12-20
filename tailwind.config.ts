import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { voltra: { black: "#050608", navy: "#0B1220", cyan: "#A3F7FF" } } } },
  plugins: []
};
export default config;