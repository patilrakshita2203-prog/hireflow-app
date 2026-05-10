import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import WorkerDashboard from "./WorkerDashboard";
import EmployerDashboard from "./EmployerDashboard";
import AdminDashboard from "./AdminDashboard";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const { user, userDoc, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [loading, user, navigate]);

  if (loading) {
    return (
      <div className="full-loader">
        <span className="loader-ring" />
      </div>
    );
  }

  if (!userDoc) {
    return (
      <div className="full-loader">
        <span className="loader-ring" />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        {userDoc.role === "worker" && <WorkerDashboard />}
        {userDoc.role === "employer" && <EmployerDashboard />}
        {userDoc.role === "admin" && <AdminDashboard />}
      </main>
    </div>
  );
}