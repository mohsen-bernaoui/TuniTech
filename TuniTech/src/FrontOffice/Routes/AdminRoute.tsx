// AdminRoute.tsx
import { Navigate, Outlet } from "react-router-dom";
import { useUserContext } from "../../context/userContext";

const AdminRoute = () => {
  const { user, loading } = useUserContext();

  if (loading) {
    return <div>Loading...</div>; // Loading state
  }

  return user && user.role === "Admin" ? <Outlet /> : <Navigate to="/home" />;
};

export default AdminRoute;
