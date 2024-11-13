import axios from "axios";
import setupInterceptors from "../setupInterceptors";
const BASE_URL = "http://localhost:3000"; // Replace with your backend URL

// Create an Axios instance
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});
// Define the exception routes
const exceptionRoutes = ["/Users/LoggedIn"];

// Set up interceptors
setupInterceptors(axiosInstance, exceptionRoutes);
const userService = {
  getLogedInUser: async () => {
    try {
      const response = await axiosInstance.get("/Users/LoggedIn");
      return response.data;
    } catch (error) {
      throw error.response.data;
    }
  },
  fetchUserRole: async () => {
    try {
      const response = await axiosInstance.get("/Users/role");
      // console.log(response.data);

      return response.data;
    } catch (error) {
      throw error.response.data;
    }
  },
  getAllUsers: async () => {
    try {
      const response = await axiosInstance.get("/Users/all");
      return response.data.user;
    } catch (error) {
      throw error.response.data;
    }
  },
  archiveUser: async (id) => {
    try {
      const response = await axiosInstance.patch(`/Users/${id}/archive`);
      return response.data;
    } catch (error) {
      throw error.response.data;
    }
  },
  unarchiveUser: async (id) => {
    try {
      const response = await axiosInstance.patch(`/Users/${id}/unarchive`);
      return response.data;
    } catch (error) {
      throw error.response.data;
    }
  },
  getUser: async (id) => {
    try {
      const response = await axiosInstance.get(`/Users/${id}`);
      return response.data;
    } catch (error) {
      throw error.response.data;
    }
  },
  
  
};
export default userService;
