
import axios from "axios";

const API_URL = "https://resume-analyzer-using-gen-ai-react.vercel.app";

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT token to requests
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
    console.error(
      "Auth API Error:",
      error.response?.data || error.message
    );

    return Promise.reject(error);
  }
);

// Register user
export async function register({ username, email, password }) {
  const response = await api.post("/api/auth/register", {
    username,
    email,
    password,
  });

  // Store token if registration returns one
  const token =
    response.data?.token ||
    response.data?.data?.token;

  if (token) {
    localStorage.setItem("token", token);
  }

  return response.data;
}

// Login user
export async function login({ email, password }) {
  const response = await api.post("/api/auth/login", {
    email,
    password,
  });

  // Store JWT token
  const token =
    response.data?.token ||
    response.data?.data?.token;

  if (token) {
    localStorage.setItem("token", token);
  }

  return response.data;
}

// Logout user
export async function logout() {
  try {
    const response = await api.get("/api/auth/logout");
    return response.data;
  } finally {
    localStorage.removeItem("token");
  }
}

// Get logged-in user
export async function getMe() {
  const response = await api.get("/api/auth/get-me");
  return response.data;
}

export default api;
