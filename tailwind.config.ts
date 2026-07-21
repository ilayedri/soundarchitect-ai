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
        canvas: "#ffffff",
        ink: "#090909",
        mist: "#f5f5f4",
      },
      boxShadow: {
        premium: "0 28px 80px -30px rgba(0, 0, 0, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
