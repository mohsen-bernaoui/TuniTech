import authService from "./Auth/authServices";

export default function setupInterceptors(axiosInstance, exceptionRoutes) {
  // Request Interceptor
  axiosInstance.interceptors.request.use(
    function (config) {
      // Read on every request: the token changes on sign in and refresh.
      const token = localStorage.getItem("token");
      if (token && !exceptionRoutes.includes(config.url)) {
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
    (response) => response,
    async function (error) {
      const originalRequest = error.config;

      // Immediately log out if "jwt must be provided" error is encountered
      if (
        !exceptionRoutes.includes(originalRequest.url) &&
        error.response &&
        error.response.data.message === "jwt must be provided"
      ) {
        await authService.logout();
        return Promise.reject(error); // Reject without retrying
      }

      // Handle other JWT or authorization-related errors
      if (
        !exceptionRoutes.includes(originalRequest.url) &&
        error.response &&
        (error.response.status === 401 ||
          error.response.data.message.includes("Invalid token") ||
          error.response.data.message.includes("Token expired") ||
          error.response.data.message.includes("Access denied"))
      ) {
        if (!originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const newToken = await authService.refreshToken();
            if (!newToken) {
              await authService.logout();
              return Promise.reject(error); // Reject without retrying
            }

            // Update token and retry the request with the new token
            localStorage.setItem("token", newToken);
            originalRequest.headers["authorization"] = newToken;

            return axiosInstance(originalRequest);
          } catch (refreshError) {
            await authService.logout();
            return Promise.reject(refreshError); // Reject without retrying
          }
        }
      }

      return Promise.reject(error);
    }
  );
}
