import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 60000,
});

// Check backend health
export const checkBackendHealth = async () => {
  const response = await api.get("/health");
  return response.data;
};

// Upload resume for AI analysis
export const uploadResume = async (file, onProgress) => {
  const formData = new FormData();

  formData.append("resume", file);

  const response = await api.post("/resumes/upload", formData, {
    onUploadProgress: (event) => {
      if (!event.total) return;

      const percentage = Math.round((event.loaded * 100) / event.total);

      onProgress?.(percentage);
    },
  });

  return response.data;
};

// Fetch a profile by ID
export const getProfile = async (profileId) => {
  const response = await api.get(`/profiles/${profileId}`);
  return response.data;
};

// Fetch all saved profiles
export const getAllProfiles = async () => {
  const response = await api.get("/profiles");
  return response.data;
};

export default api;