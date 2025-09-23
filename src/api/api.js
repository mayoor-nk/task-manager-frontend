import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:9090/api",
});

API.interceptors.request.use(
  (req) => {
    const token = localStorage.getItem("token");
    if (token) req.headers.Authorization = `Bearer ${token}`;
    return req;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle expired token / unauthorized
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token expired or unauthorized
      localStorage.removeItem("token"); // clear token
      window.location.href = "/login";  // redirect to login page
    }
    return Promise.reject(error);
  }
);

export default API;
