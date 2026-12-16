import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    // In development, /api requests are forwarded to the Express server (no CORS needed).
    proxy: { "/api": "http://localhost:5000" },
  },
});
