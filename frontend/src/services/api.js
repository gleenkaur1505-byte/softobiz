import axios from "axios";

// Empty base uses Vite's same-origin proxy (/api -> http://localhost:5000) in dev/preview,
// or set VITE_API_URL in .env for separate production hosting.
export const API_BASE_URL = import.meta.env.VITE_API_URL || "";

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`
});

// Attach JWT token automatically on every request if logged in
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("softobiz_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Helper to resolve uploaded image paths from backend
export const getAssetUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("data:")) {
    return path;
  }
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${API_BASE_URL}${cleanPath}`;
};

export default api;
