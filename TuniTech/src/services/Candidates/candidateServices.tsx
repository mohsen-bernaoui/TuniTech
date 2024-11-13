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
const candidateServices = {
  getCandidates: async () => {
    try {
      const response = await axiosInstance.get("/Candidates");
      return response.data;
    } catch (error) {
      throw error.response.data;
    }
  },
  getCandidate: async (id) => {
    try {
      const response = await axiosInstance.get(`/Candidates/${id}`);
      return response.data;
    } catch (error) {
      throw error.response.data;
    }
  },
  createCandidate: async (candidateData) => {
    try {
      const response = await axiosInstance.post("/Candidates", candidateData);
      return response.data;
    } catch (error) {
      throw error.response.data;
    }
  },
  updateCandidate: async (id, candidateData) => {
    try {
      const response = await axiosInstance.put(
        `/Candidates/${id}`,
        candidateData
      );
      return response.data;
    } catch (error) {
      throw error.response.data;
    }
  },
  archiveCandidate: async (id) => {
    try {
      const response = await axiosInstance.put(`/Candidates/archive/${id}`);
      return response.data;
    } catch (error) {
      throw error.response.data;
    }
  },
  unarchiveCandidate: async (id) => {
    try {
      const response = await axiosInstance.put(`/Candidates/unarchive/${id}`);
      return response.data;
    } catch (error) {
      throw error.response.data;
    }
  },
};
export default candidateServices;
