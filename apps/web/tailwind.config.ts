import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#0A0A0B",
        surface: "#161618",
        accent: "#C5A059"
      },
      borderColor: {
        subtle: "rgba(255,255,255,0.1)"
      },
      boxShadow: {
        glass: "0 10px 40px rgba(0,0,0,0.25)"
      }
    }
  },
  plugins: []
};

export default config;
