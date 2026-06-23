import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./config/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#1B4332",
        field: "#2D6A4F",
        wheat: "#B08433",
        earth: "#6B4F3A",
        bone: "#FAF8F3",
        ink: "#1A1A1A"
      },
      boxShadow: {
        premium: "0 24px 70px rgba(26, 26, 26, 0.16)"
      }
    }
  },
  plugins: []
};

export default config;
