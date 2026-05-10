import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const { userDoc, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const roleColor = {
    worker: "#10b981",
    employer: "#6366f1",
    admin: "#f59e0b",
  };

  const initials = userDoc?.name
    ? userDoc.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <span className="nav-logo">⬡</span>
          <span className="nav-logo-text">Hireflow</span>
        </div>

        <div className="navbar-right">
          <span
            className="role-badge"
            style={{ background: roleColor[userDoc?.role] + "20", color: roleColor[userDoc?.role], border: `1px solid ${roleColor[userDoc?.role]}40` }}
          >
            {userDoc?.role}
          </span>

          <div className="nav-user" onClick={() => setMenuOpen((o) => !o)}>
            <div
              className="nav-avatar"
              style={{ background: roleColor[userDoc?.role] + "30", color: roleColor[userDoc?.role] }}
            >
              {initials}
            </div>
            <span className="nav-name">{userDoc?.name?.split(" ")[0]}</span>
            <span className="nav-caret">▾</span>

            {menuOpen && (
              <div className="nav-menu">
                <div className="nav-menu-header">
                  <p className="nav-menu-name">{userDoc?.name}</p>
                  <p className="nav-menu-email">{userDoc?.email}</p>
                </div>
                <button className="nav-menu-item danger" onClick={logout}>
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
