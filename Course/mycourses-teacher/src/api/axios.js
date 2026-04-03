import axios from "axios";
//baseUrl
const MyApp = axios.create({
  baseURL: "http://localhost:5001",
});

// Sorğu göndərilməmişdən əvvəl Token əlavə edilir
MyApp.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default MyApp;
