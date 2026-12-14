import axios from "axios";

// Centralized Axios instance so the base URL can be swapped
// to the real ShopNest Phase 4 backend without editing components.
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://dummyjson.com";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export default axiosInstance;
