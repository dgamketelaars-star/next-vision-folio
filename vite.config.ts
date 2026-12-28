import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  // GitHub Pages serves the site from /<repo>/, Netlify from the root.
  base: process.env.NETLIFY ? "/" : "/soft-hour-photography/",
  server: { port: 8080 },
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
