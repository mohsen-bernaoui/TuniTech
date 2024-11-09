import axios from "axios";
import setupInterceptors from "../setupInterceptors";
const BASE_URL = "http://localhost:3000"; // Replace with your backend URL

// Create an Axios instance
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});
// Define the exception routes
const exceptionRoutes = [];

// Set up interceptors
setupInterceptors(axiosInstance, exceptionRoutes);
const jobService = {
  getJobs: async () => {
    try {
      const response = await axiosInstance.get("/Jobs");
      return response.data;
    } catch (error) {
      throw error.response.data;
    }
  },
  getJob: async (id) => {
    try {
      const response = await axiosInstance.get(`/Jobs/${id}`);
      return response.data;
    } catch (error) {
      throw error.response.data;
    }
  },
  createJob: async (jobData) => {
    try {
      const response = await axiosInstance.post("/Jobs", jobData);
      return response.data;
    } catch (error) {
      throw error.response.data;
    }
  },
  updateJob: async (id, jobData) => {
    try {
      const response = await axiosInstance.put(`/Jobs/${id}`, jobData);
      return response.data;
    } catch (error) {
      throw error.response.data;
    }
  },
  archiveJob: async (id) => {
    try {
      const response = await axiosInstance.patch(`/Jobs/${id}/archive`);
      return response.data;
    } catch (error) {
      throw error.response.data;
    }
  },
  unarchiveJob: async (id) => {
    try {
      const response = await axiosInstance.patch(`/Jobs/${id}/unarchive`);
      return response.data;
    } catch (error) {
      throw error.response.data;
    }
  },
  getArchivedJobs: async () => {
    try {
      const response = await axiosInstance.get("/Jobs/archived");
      return response.data;
    } catch (error) {
      throw error.response.data;
    }
  },
  applyForJob: async (id) => {
    try {
      const response = await axiosInstance.post(`/Jobs/${id}/apply`);
      return response.data;
    } catch (error) {
      return error.response.data;
    }
  },
};
export default jobService;