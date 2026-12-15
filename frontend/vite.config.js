import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const proxyTarget = (env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");

  const backendProxy = {
    "/api": {
      target: proxyTarget,
      changeOrigin: true,
      secure: true
    },
    "/uploads": {
      target: proxyTarget,
      changeOrigin: true,
      secure: true
    }
  };

  return {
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
  };
});
