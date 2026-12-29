
import axios from "axios";

// Backend API URL
const API_URL = "https://resume-analyzer-using-gen-ai-react.vercel.app";

// Create Axios instance
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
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
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error(
      "API Error:",
      error.response?.data || error.message
    );

    return Promise.reject(error);
  }
);

/**
 * Generate interview report
 */
export const generateInterviewReport = async ({
  jobDescription,
  selfDescription,
  resumeFile,
}) => {
  try {
    const formData = new FormData();

    formData.append("jobDescription", jobDescription);
    formData.append("selfDescription", selfDescription);
    formData.append("resume", resumeFile);

    const response = await api.post(
      "/api/interview/",
      formData
    );

    return response.data;
  } catch (error) {
    console.error(
      "Generate Interview Report Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};

/**
 * Get interview report by ID
 */
export const getInterviewReportById = async (interviewId) => {
  try {
    const response = await api.get(
      `/api/interview/report/${interviewId}`
    );

    return response.data;
  } catch (error) {
    console.error(
      "Get Interview Report Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};

/**
 * Get all interview reports
 */
export const getAllInterviewReports = async () => {
  try {
    const response = await api.get("/api/interview/");

    return response.data;
  } catch (error) {
    console.error(
      "Get All Interview Reports Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};

/**
 * Generate resume PDF
 */
export const generateResumePdf = async ({ interviewReportId }) => {
  try {
    const response = await api.post(
      `/api/interview/resume/pdf/${interviewReportId}`,
      null,
      {
        responseType: "blob",
      }
    );

    return response.data;
  } catch (error) {
    console.error(
      "Generate Resume PDF Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};

export default api;
