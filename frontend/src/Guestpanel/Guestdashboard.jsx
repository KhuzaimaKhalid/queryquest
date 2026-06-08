import React from "react";
import { useNavigate, Navigate } from "react-router-dom";

export default function Guestdashboard() {
  const navigate = useNavigate();
  const guestEmail = localStorage.getItem("guestpanel");
  const role = localStorage.getItem("role");

  if (!guestEmail || role !== "guest") {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div style={{ fontFamily: "Inter, sans-serif", minHeight: "100vh", background: "#f8f9fa" }}>
      <header style={{ background: "#1a202c", color: "#fff", padding: "16px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ margin: 0 }}>Stayease</h2>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <span style={{ fontSize: "0.9rem", color: "#a0aec0" }}>{guestEmail}</span>
          <button onClick={handleLogout} style={{ background: "#e53e3e", color: "#fff", border: "none", padding: "8px 16px", borderRadius: "6px", cursor: "pointer" }}>
            Logout
          </button>
        </div>
      </header>

      <main style={{ padding: "60px 32px", textAlign: "center" }}>
        <h1 style={{ fontSize: "2rem", color: "#1a202c", marginBottom: "12px" }}>Welcome to Stayease 🏨</h1>
        <p style={{ color: "#718096", fontSize: "1.1rem" }}>You are logged in as <strong>{guestEmail}</strong></p>
      </main>
    </div>
  );
}