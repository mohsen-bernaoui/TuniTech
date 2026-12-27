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
import MyApplications from "../Hiring/MyApplications";
import Pipeline from "../Hiring/Pipeline";
import Interviews from "../Hiring/Interviews";
import Notifications from "../Hiring/Notifications";
import { session } from "@/services/session";

// Decided when the page is shown, not once at start-up, so signing in takes effect at once.
const AdminDashboard = () => (session().admin ? <Dashboard /> : <Navigate to="/home" />);
const Applications = () => (session().admin ? <Pipeline /> : <MyApplications />);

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
        path: "/applications",
        element: (
          <ProtectedRoute>
            <Applications />
          </ProtectedRoute>
        ),
      },
      {
        path: "/interviews",
        element: (
          <ProtectedRoute>
            <Interviews />
          </ProtectedRoute>
        ),
      },
      {
        path: "/notifications",
        element: (
          <ProtectedRoute>
            <Notifications />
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
            <AdminDashboard />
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
