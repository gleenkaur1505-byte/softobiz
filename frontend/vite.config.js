import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const backendProxy = {
  "/api": {
    target: "http://localhost:5000",
    changeOrigin: true
  },
  "/uploads": {
    target: "http://localhost:5000",
    changeOrigin: true
  }
};

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    proxy: backendProxy
  },
  preview: {
    port: 5173,
    host: true,
    proxy: backendProxy
  }
});
