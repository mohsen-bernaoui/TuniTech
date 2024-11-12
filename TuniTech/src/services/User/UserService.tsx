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
      console.log(response.data);

      return response.data;
    } catch (error) {
      throw error.response.data;
    }
  },
};
export default userService;
