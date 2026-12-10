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
        // Huawei consumer-inspired palette (see plan / OpenDesignMD consumer-huawei)
        ink: "#000000",
        inkMuted: "#666666",
        inkSubtle: "#7F7F7F",
        canvas: "#F1F3F5",
        surface: "#FFFFFF",
        brandRed: "#CE0E2D",
        brandBlue: "#17479D",
        line: "#B2B2B2",
        lineSoft: "#E4E8EC",
        // Legacy aliases remapped to the new palette to minimise churn.
        lightOrange: "#000000",
        darkOrange: "#CE0E2D",
        lightText: "#666666",
        accent: "#000000",
        accentWhite: "#FFFFFF",
        lightRed: "#CE0E2D",
        lightGreen: "#000000",
        bgLight: "#F1F3F5",
      },
      fontFamily: {
        sans: [
          "var(--font-manrope)",
          "Manrope",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
      borderRadius: {
        btn: "4px",
        card: "2px",
      },
      maxWidth: {
        shell: "1440px",
      },
      boxShadow: {
        float: "0px 4px 20px rgba(0,0,0,0.12)",
      },
    },
  },
  plugins: [],
};
export default config;
