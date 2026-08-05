  import axios from "axios";

  export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL ?? "https://api.connecthub.local/v1",
    headers: {
      "Content-Type": "application/json",
    },
    timeout: 15000,
  });

  api.interceptors.request.use((config) => {
    const token = window.localStorage.getItem("connecthub_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  });

  api.interceptors.response.use(
    (response) => response,
    (error) => {
      const message =
        error.response?.data?.message ??
        error.message ??
        "ConnectHub could not complete the request.";

      return Promise.reject(new Error(message));
    },
  );

  export const socialApi = {
    getFeed: () => api.get("/posts"),
    getProfile: (handle) => api.get(`/profiles/${handle}`),
    getMessages: () => api.get("/messages"),
    createPost: (payload) => api.post("/posts", payload),
    toggleLike: (postId) => api.post(`/posts/${postId}/likes`),
  };
