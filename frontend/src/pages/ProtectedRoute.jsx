import { Navigate, Outlet } from "react-router-dom";
import { getAccessToken } from "../services/tokenStore";

function ProtectedRoute() {
  const userToken = getAccessToken();

  if (!userToken) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
