import axios from "axios";
// Axios instance + base URL cho API
const instance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8081" // Cấu hình trỏ tới Backend
});

instance.interceptors.request.use(
  function (config) {
    // Gắn JWT access token vào mọi request
    config.headers.Authorization = `Bearer ${localStorage.getItem("access_token")}`;
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

instance.interceptors.response.use(
  function (response) {
    // Đồng nhất response từ API
    if (response && response.data) return response.data;
    return response;
  },
  function (error) {
    if (error?.response?.data) return error?.response?.data;
    return Promise.reject(error);
  }
);

export default instance;
