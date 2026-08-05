import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

// Attach JWT token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle API errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Something went wrong.";

    return Promise.reject(new Error(message));
  }
);

// API helper functions
export const socialApi = {
  // Authentication
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  getCurrentUser: () => api.get("/auth/me"),

  // Posts
  getFeed: () => api.get("/posts"),
  createPost: (data) => api.post("/posts", data),

  // Future Features
  getProfile: (username) => api.get(`/profiles/${username}`),
  getMessages: () => api.get("/messages"),
  toggleLike: (postId) => api.post(`/posts/${postId}/likes`),
};

export default api;