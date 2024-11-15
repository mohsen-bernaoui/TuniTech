import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";

export const getUserRole = () => {
  try {
    // Read the token from cookies
    const token = Cookies.get("refreshToken");
    if (!token) {
      return null; // No token found
    }

    // Decode the token to access user information
    const decodedToken = jwtDecode(token);
    return decodedToken.role; // Return the user role
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
};
export const getUserid = () => {
  try {
    // Read the token from cookies
    const token = localStorage.getItem("token");
    if (!token) {
      return null; // No token found
    }

    // Decode the token to access user information
    const decodedToken = jwtDecode(token);
    return decodedToken.id; // Return the user role
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
}