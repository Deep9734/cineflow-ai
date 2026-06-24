/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cine: {
          bg: "#0b0b0f",
          panel: "#15151c",
          accent: "#e63946",
          text: "#f1f1f1",
          muted: "#8a8a96",
        },
      },
    },
  },
  plugins: [],
};
