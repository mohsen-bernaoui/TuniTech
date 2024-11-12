import { createBrowserRouter, Navigate } from "react-router-dom";
import SidebarLayout from "../Layout";
import Profile from "../Candidate/Profile";
import LoginComponent from "../Auth/login";
import RegisterComponent from "../Auth/register";
import HomePage from "../Homepage";
import ProtectedRoute from "./ProtectedRoute";
import CandidateManagement from "../Candidate/CandidateManagement";
import CandidateProfile from "../Candidate/CandidateDetails";
import CandidateForm from "../Candidate/CandidateForm";
import JobDetails from "../Jobs/ListJobsById/JobofferById";
import JobOffer from "../Jobs/ListJobs/Joboffer";
import Dashboard from "../Dashboard/Dashboard";
import AdminRoute from "./AdminRoute";
const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <SidebarLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "/",
        element: <Navigate to="/home" />,
      },
      {
        path: "/home",
        element: <HomePage />,
      },
      {
        path: "/candidates",
        element: <CandidateManagement />,
      },
      {
        path: "/candidates/new",
        element: <CandidateForm />,
      },
      {
        path: "/candidates/:id",
        element: <CandidateProfile />,
      },
      {
        path: "/candidates/:id/edit",
        element: <CandidateForm />,
      },
      {
        path: "/profile",
        element: <Profile />,
      },
      { path: "/jobs", element: <JobOffer /> },
      {
        path: "jobs/:id",
        element: <JobDetails />,
      },
      {
        path: "dashboard",
        element: <Dashboard />,
      },
    ],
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
  {
    path: "/",
    element: <Navigate to="/home" />,
  },
  {
    path: "/home",
    element: <HomePage />,
  },
  { path: "/jobs", element: <JobOffer /> },
  {
    path: "/candidates",
    element: <CandidateManagement />,
  },
  {
    path: "/candidates/new",
    element: <CandidateForm />,
  },
  {
    path: "/candidates/:id",
    element: <CandidateProfile />,
  },
  {
    path: "/candidates/:id/edit",
    element: <CandidateForm />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },
  {
    path: "jobs/:id",
    element: <JobDetails />,
  },
  {
    path: "dashboard",
    element: <Dashboard />,
  },
]);

export default router;
