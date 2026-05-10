import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {

  const { user, loading } = useAuth();

  // WAIT until Firebase finishes checking auth
  if (loading) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "24px",
        }}
      >
        Loading...
      </div>
    );
  }

  // If no user → go back to auth
  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  // User logged in → allow dashboard
  return children;
}