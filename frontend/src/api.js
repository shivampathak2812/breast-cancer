import axios from "axios";

const BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

const api = axios.create({ baseURL: BASE, timeout: 15000 });

export const checkHealth = () => api.get("/health").then((r) => r.data);

export const predict = (features) =>
  api.post("/predict", { features }).then((r) => r.data);

export const predictBatch = (samples) =>
  api.post("/predict/batch", { samples }).then((r) => r.data);

export const getFeatures = () => api.get("/features").then((r) => r.data);

export default api;
