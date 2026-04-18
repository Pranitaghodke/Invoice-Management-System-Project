import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5105/api",//"http://invoice-api:5000/api"     // "http://localhost:5105/api", // ⚠️ change port if needed
});

// Attach token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;