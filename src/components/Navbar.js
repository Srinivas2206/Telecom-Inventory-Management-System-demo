import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const handleLogout = () => {
    logout();
    nav("/");
  };

  return (
    <header className="navbar">
      <div className="brand">Lumen TIMS</div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        {user && <Link to="/dashboard">Dashboard</Link>}
        {user && (user.role === "staff" || user.role === "admin") && <Link to="/stock">Stock</Link>}
        {user && user.role === "admin" && <Link to="/admin">Admin</Link>}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {!user ? (
          <>
            {/* <Link to="/login">Login</Link> */}
            {/* <Link to="/signup" className="btn">Signup</Link> */}
          </>
        ) : (
          <>
            <div className="role-pill">{user.username} — {user.role}</div>
            <button className="btn ghost" onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </header>
  );
}
