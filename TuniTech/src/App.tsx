import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import LoginComponent from "./FrontOffice/Auth/login";
import HomePage from "./FrontOffice/Homepage";
import Profile from "./FrontOffice/Candidate/Profile";
import RegisterComponent from "./FrontOffice/Auth/register";

const App = () => {
  const isAuthenticated = !!localStorage.getItem("token"); // Check if token exists in localStorage

  return (
    <Router>
      <Routes>
        {/* Default route to redirect based on authentication status */}
        <Route
          path="/"
          element={
            isAuthenticated ? <Navigate to="/home" /> : <Navigate to="/login" />
          }
        />

        {/* Login route */}
        <Route
          path="/login"
          element={
            isAuthenticated ? <Navigate to="/home" /> : <LoginComponent />
          }
        />

        {/* Register route */}
        <Route
          path="/register"
          element={
            isAuthenticated ? <Navigate to="/home" /> : <RegisterComponent />
          }
        />

        {/* Protected Routes */}
        <Route
          path="/home"
          element={isAuthenticated ? <HomePage /> : <Navigate to="/login" />}
        />
        <Route
          path="/profile"
          element={isAuthenticated ? <Profile /> : <Navigate to="/login" />}
        />

        {/* Catch-all route for undefined paths */}
        <Route
          path="*"
          element={<Navigate to={isAuthenticated ? "/home" : "/login"} />}
        />
      </Routes>
    </Router>
  );
};

export default App;
