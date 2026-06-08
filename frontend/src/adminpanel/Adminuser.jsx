import React, { useState, useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import axios from "axios";
import "../CSS/style.css";

export default function Adminuser() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();
  const adminEmail = localStorage.getItem("adminEmail");
  const receptionistEmail = localStorage.getItem("receptionistemail");
  const role = localStorage.getItem("role");

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/user/getAllUsers`)
      .then((res) => {
        setUsers(res.data.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  if (
    (!adminEmail && !receptionistEmail) ||
    (role !== "admin" && role !== "receptionist")
  ) {
    return <Navigate to="/" replace />;
  }

  const handleLogout = () => {
    localStorage.removeItem("adminEmail");
    localStorage.removeItem("receptionistemail");
    localStorage.removeItem("role");
    navigate("/");
  };

  const filteredUsers = users.filter(
    (user) => user.email?.toLowerCase().includes(search.toLowerCase())
  );

  const handleUserClick = (id) => {
    navigate(`/adminuserdetails/${id}`);
  };

  const getRoleLabel = (role_id) => {
    if (role_id === 1) return "Admin";
    if (role_id === 2) return "User";
    return role_id || "—";
  };

  return (
    <div className="wrap">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "active" : ""}`} id="sidebar">
        <button className="close-btn" onClick={() => setSidebarOpen(false)}>✖</button>
        <div className="brand">
          <div className="logo">SE</div>
          <div>
            <h2 style={{ textTransform: "capitalize" }}>Stayease {role}</h2>
            <p style={{ textTransform: "capitalize" }}>{role} panel</p>
          </div>
        </div>

        <nav className="nav">
          <a href="/admindashboard"><span className="icon">📊</span> Dashboard</a>
          {role === "admin" && (
            <a href="/adminuser"><span className="icon">👥</span> Users</a>
          )}
          <button
            onClick={handleLogout}
            style={{ background: 'none', border: 'none', padding: 0, width: '100%', textAlign: 'left', cursor: 'pointer', color: 'inherit' }}
          >
            <span className="icon">🚪</span> Logout
          </button>
        </nav>
      </aside>

      {/* Main content */}
      <main className="main">
        <div className="topbar">
          <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1 }}>
            <button className="hamburger" onClick={() => setSidebarOpen(true)}>☰</button>
            <div className="search">
              <input
                placeholder="Search by email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="profile">
            <div style={{ textAlign: "right" }}>
              <div style={{ fontWeight: "700" }}>{role}</div>
              <small style={{ color: "var(--muted)" }}>{adminEmail || receptionistEmail}</small>
            </div>
            <div className="avatar"></div>
          </div>
        </div>

        <section className="content">
          <h2>Users List</h2>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Email</th>
                <th>Role</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id} style={{ cursor: "pointer" }} onClick={() => handleUserClick(user.id)}>
                    <td>{user.id}</td>
                    <td>{user.email}</td>
                    <td>{getRoleLabel(user.role_id)}</td>
                    <td>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleUserClick(user.id);
                        }}
                        style={{
                          padding: "6px 12px",
                          fontSize: "13px",
                          background: "#2563eb",
                          color: "white",
                          border: "none",
                          borderRadius: "6px",
                          cursor: "pointer"
                        }}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" style={{ textAlign: "center", padding: "20px" }}>
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}