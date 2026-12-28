import { API_URL } from "../config";
import axios from "axios";
import setupInterceptors from "../setupInterceptors";
import { logout, refreshToken } from "../session";
import { jwtDecode } from "jwt-decode";
const BASE_URL = API_URL;

// Create an Axios instance
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

// Define the exception routes
const exceptionRoutes = ["/Auth/login", "/Auth/verify-token", "/Auth/logout"];

// Set up interceptors
setupInterceptors(axiosInstance, exceptionRoutes);

const authService = {
  login: async (email, password) => {
    try {
      const response = await axiosInstance.post("/Auth/login", {
        email,
        password,
      });

      const { token } = response.data;
      localStorage.setItem("token", token);
      window.location.href = "/home";
      return token;
    } catch (error) {
      throw error; // the form reads error.response.status
    }
  },
  logout,
  register: async (userData) => {
    try {
      const response = await axiosInstance.post("/Auth/register", userData);
      const { token } = response.data;
      localStorage.setItem("token", token);
      window.location.href = "/home";
      return response.data.message;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Registration did not go through. Try again."
      );
    }
  },
  refreshToken,
  verifyToken: (token) => {
    return new Promise((resolve, reject) => {
      try {
        const decoded = jwtDecode(token);
        const currentTime = Math.floor(Date.now() / 1000);

        // Check if the token is expired
        if (decoded.exp < currentTime) {
          reject(new Error("Token has expired"));
        } else {
          resolve(decoded); // Token is valid
        }
      } catch (error) {
        reject(new Error("Invalid token"));
      }
    });
  },
};

export default authService;
