import axios from "axios";
axios
const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {

    const errorData = {
      message: error.response?.data?.message || "Server error",
      status: error.response?.status || 500,
      data: error.response?.data || null
    };
    return Promise.reject(errorData);
  }
);

export default axiosInstance;