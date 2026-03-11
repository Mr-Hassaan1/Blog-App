import { Navigate } from "react-router-dom";

function ProtectedRoutes({ children }) {
  const currentUser = JSON.parse(localStorage.getItem("CurrentUser"));

  if (!currentUser) {
    return <Navigate to="/signin" />;
  }
  return children;
}

export default ProtectedRoutes;
