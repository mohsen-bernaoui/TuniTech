import { createBrowserRouter, Navigate } from "react-router-dom";
import Profile from "../Profile/Profile";
import LoginComponent from "../Auth/login";
import RegisterComponent from "../Auth/register";
import HomePage from "../Homepage";
import ProtectedRoute from "./ProtectedRoute";
import CandidateManagement from "../Candidate/CandidateManagement";
import CandidateProfile from "../Candidate/CandidateDetails";
import CandidateForm from "../Candidate/CandidateForm";
import JobDetails from "../Jobs/ListJobsById/JobofferById";
import JobOffer from "../Jobs/ListJobs/Joboffer";
import Dashboard from "../../BackOffice/Dashboard/Dashboard";
import Layout from "../Layout";
import { jwtDecode } from "jwt-decode";

// Function to check user role
const isAdmin = () => {
  const token = localStorage.getItem("token");
  if (!token) return false;
  console.log("🚀 ~ isAdmin ~ token:", token);

  const decodedToken = jwtDecode(token);
  return decodedToken?.role === "Admin";
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, // Wrap the entire app in Layout
    children: [
      {
        path: "/",
        element: (
          <ProtectedRoute allowUnAuth>
            <HomePage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/home",
        element: (
          <ProtectedRoute allowUnAuth>
            <HomePage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/jobs",
        element: (
          <ProtectedRoute allowUnAuth>
            <JobOffer />
          </ProtectedRoute>
        ),
      },
      {
        path: "/jobs/:id",
        element: (
          <ProtectedRoute allowUnAuth>
            <JobDetails />
          </ProtectedRoute>
        ),
      },
      {
        path: "/candidates",
        element: (
          <ProtectedRoute>
            <CandidateManagement />
          </ProtectedRoute>
        ),
      },
      {
        path: "/candidates/new",
        element: (
          <ProtectedRoute>
            <CandidateForm />
          </ProtectedRoute>
        ),
      },
      {
        path: "/candidates/:id",
        element: (
          <ProtectedRoute>
            <CandidateProfile />
          </ProtectedRoute>
        ),
      },
      {
        path: "/candidates/:id/edit",
        element: (
          <ProtectedRoute>
            <CandidateForm />
          </ProtectedRoute>
        ),
      },
      {
        path: "/profile",
        element: (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        ),
      },
      {
        path: "/dashboard",
        element: (
          <ProtectedRoute>
            {isAdmin() ? <Dashboard /> : <Navigate to="/home" />}
          </ProtectedRoute>
        ),
      },
      {
        path: "/login",
        element: <LoginComponent />,
      },
      {
        path: "/register",
        element: <RegisterComponent />,
      },
      {
        path: "*",
        element: <Navigate to="/home" />,
      },
    ],
  },
]);

export default router;
