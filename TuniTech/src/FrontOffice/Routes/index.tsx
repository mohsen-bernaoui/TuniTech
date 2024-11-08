import { createBrowserRouter, Navigate } from 'react-router-dom';
import SidebarLayout from '../Layout';
import Profile from '../Candidate/Profile';
import LoginComponent from '../Auth/login';
import RegisterComponent from '../Auth/register';
import HomePage from '../Homepage';
import ProtectedRoute from './ProtectedRoute';

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <SidebarLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: '/',
        element: <Navigate to="/home" />
      },
      {
        path: '/home',
        element: <HomePage />
      },
      {
        path: '/profile',
        element: <Profile />
      }
    ]
  },
  {
    path: '/login',
    element: <LoginComponent />
  },
  {
    path: '/register',
    element: <RegisterComponent />
  },
  {
    path: '*',
    element: <Navigate to="/home" />
  }
]);

export default router;
