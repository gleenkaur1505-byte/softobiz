import axios from "axios";

const LIVE_API_URL = "https://softobiz.onrender.com";

// Use VITE_API_URL when set, fall back to the live backend in production builds,
// or use Vite's same-origin proxy (/api -> http://localhost:5000) in dev when unset.
export const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? LIVE_API_URL : "")
).replace(/\/+$/, "");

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
