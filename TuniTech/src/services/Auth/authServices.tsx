import axios from "axios";
import setupInterceptors from "../setupInterceptors";
import { jwtDecode } from "jwt-decode";
const BASE_URL = "http://localhost:3000"; // Replace with your backend URL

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
      console.log("🚀 ~ login: ~ response:", response)
      
      const { token } = response.data;
      localStorage.setItem("token", token);
      window.location.href = "/home";
      return token;
    } catch (error) {
      throw error.response.data;
    }
  },
  logout: async () => {
    try {
      await axiosInstance.get("/Auth/logout");
      localStorage.removeItem("token");
      window.location.href = "/Auth/sign-in";
    } catch (error) {
      throw error.response.data;
    }
  },
  register: async (userData) => {
    try {
      const response = await axiosInstance.post("/Auth/register", userData);
      console.log("🚀 ~ register: ~ response:", response)
      return response.data.message;
    } catch (error) {
      throw new Error(
        error.response.data.message || "An error occurred during registration"
      );
    }
  },
  refreshToken: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/Auth/refreshToken`, {
        withCredentials: true,
      });
      const { token } = response.data;
      console.log("🚀 ~ refreshToken: ~ token:", token)
      if (!token) {
        await authService.logout();
      }
      return token;
    } catch (error) {
      console.error("Unable to refresh token:", error);
      await authService.logout();
      return null;
    }
  },
  verifyToken: (token) => {
    return new Promise((resolve, reject) => {
      try {
        const decoded = jwtDecode(token);
        console.log("🚀 ~ returnnewPromise ~ decoded:", decoded)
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
