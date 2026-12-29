
import axios from "axios";

const API_URL = "https://resume-analyzer-using-gen-ai-react.vercel.app";

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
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
    console.error(
      "Interview API Error:",
      error.response?.data || error.message
    );

    return Promise.reject(error);
  }
);

// Generate interview report
export const generateInterviewReport = async ({
  jobDescription,
  selfDescription,
  resumeFile,
}) => {
  const formData = new FormData();

  formData.append("jobDescription", jobDescription);
  formData.append("selfDescription", selfDescription);
  formData.append("resume", resumeFile);

  const response = await api.post(
    "/api/interview/",
    formData
  );

  return response.data;
};

// Get interview report by ID
export const getInterviewReportById = async (interviewId) => {
  const response = await api.get(
    `/api/interview/report/${interviewId}`
  );

  return response.data;
};

// Get all interview reports
export const getAllInterviewReports = async () => {
  const response = await api.get("/api/interview/");

  return response.data;
};

// Generate resume PDF
export const generateResumePdf = async ({ interviewReportId }) => {
  const response = await api.post(
    `/api/interview/resume/pdf/${interviewReportId}`,
    null,
    {
      responseType: "blob",
    }
  );

  return response.data;
};

export default api;
