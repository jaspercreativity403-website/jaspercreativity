import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bone: "#F2EDE2",
        ivory: "#FAF7F0",
        sand: "#D5C5AA",
        clay: "#AA745A",
        burgundy: "#6D1F2A",
        tobacco: "#6D4934",
        bronze: "#8A7355",
        ink: "#24221F"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Arial", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"]
      }
    }
  },
  plugins: []
};

export default config;
