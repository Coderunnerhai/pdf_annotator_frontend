import axios from "axios";
const API = axios.create({ baseURL: "http://localhost:5100/api" });

// attach token automatically if set in localStorage
API.interceptors.request.use(cfg => {
  const token = localStorage.getItem("token");
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});
export default API;