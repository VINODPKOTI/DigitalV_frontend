import { Navigate } from "react-router-dom";
import { useAuth } from "../features/auth/context/AuthContext";
import { useEffect, useRef } from "react";
import { toast } from "react-toastify";

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  // prevents toast from firing multiple times
  const toastShownRef = useRef(false);

  useEffect(() => {
    if (!loading && !isAuthenticated && !toastShownRef.current) {
      toast.error("Please login first to access the dashboard");
      toastShownRef.current = true;
    }
  }, [loading, isAuthenticated]);

  if (loading) {
    return <div className="p-6">Checking authentication...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
