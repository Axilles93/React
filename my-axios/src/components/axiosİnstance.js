import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com", // baseURL yazılmalı
  timeout: 15000, // timeout olmalıdır
  headers: {
    "Content-type": "application/json",
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    // Cavabdan əvvəl ediləcək əməliyyatlar
    console.log("Response Interceptor:", response);
    return response; // Cavabı geri qaytarırıq
  },
  (error) => {
    // Xəta baş verərsə, mərkəzi səhv idarəetməsi
    if (error.response) {
      // Server cavabını alıb, lakin 4xx, 5xx status kodu gəlibsə
      console.log("Server error:", error.response.status);
      if (error.response.status === 401) {
        alert("Yetkisiz giriş! Tokeninizi yoxlayın.");
      }
    } else if (error.request) {
      // Sorğu göndərilib, amma cavab alınmayıb
      console.log("Request error:", error.request);
    } else {
      // Səhv baş verərkən bir şeylər yanlış getdi
      console.log("Error:", error.message);
    }
    return Promise.reject(error); // Hata olduğunda error-ı geri qaytarırıq
  }
);

export default api;
