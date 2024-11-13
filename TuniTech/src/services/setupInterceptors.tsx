/**
 * Function to set up Axios interceptors with exception routes.
 * @param {object} axiosInstance - The Axios instance to set up interceptors on.
 * @param {array} exceptionRoutes - Array of routes to be excluded from interceptors.
 */
import authService from "./Auth/authServices";
const token = localStorage.getItem("token");

const setupInterceptors = (axiosInstance, exceptionRoutes) => {
  // Request Interceptor
  axiosInstance.interceptors.request.use(
    function (config) {
      if (!exceptionRoutes.includes(config.url)) {
        config.headers["authorization"] = token;
      }
      return config;
    },
    function (error) {
      return Promise.reject(error);
    }
  );

  // Response Interceptor
  axiosInstance.interceptors.response.use(
    (response) => {
      return response;
    },
    async function (error) {
      const originalRequest = error.config;
      if (!exceptionRoutes.includes(originalRequest.url) && error.response) {
        if (error.response.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;
          try {
            const response = await axiosInstance.get("/Auth/refreshToken");
            const { token: newToken } = response.data;
            if (!newToken) {
              window.location.href = "/login";
              return Promise.reject(error);
            }
            localStorage.setItem("token", newToken);
            originalRequest.headers["authorization"] = newToken;
            return axiosInstance(originalRequest);
          } catch (refreshError) {
            window.location.href = "/login";
            return Promise.reject(refreshError);
          }
        }
      }
      return Promise.reject(error);
    }
  );
};

export default setupInterceptors;
