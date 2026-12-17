import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative asset paths so one build can be hosted on Vercel, Netlify, or GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: "./",
});
