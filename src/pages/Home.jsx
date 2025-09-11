import React from "react";
import { useNavigate } from "react-router-dom";
import "./stylee.scss"; // assuming this exists and styles are defined here

export default function Home() {
  const navigate = useNavigate();

  // const handleCardClick = (role) => {
  //   navigate(`/auth/${role}`);
  // };

  const handleCardClick = (role) => {
    navigate(`${role}`);
  };


  return (
    <div className="container">
      <div className="header-card">
        <h1 className="main-title">Welcome to Telecom Inventory Management</h1>
        <p className="subtitle">Track products, suppliers, and stock with role-based access.</p>
      </div>

      <div className="role-grid">
        <div className="role-card" onClick={() => handleCardClick("Signup")}>
          <h3>For Users</h3>
          <p>Browse available products and services.</p>
        </div>
        <div className="role-card" onClick={() => handleCardClick("staff")}>
          <h3>For Staff</h3>
          <p>Perform stock in/out operations and view transactions.</p>
        </div>
        <div className="role-card" onClick={() => handleCardClick("admin")}>
          <h3>For Admin</h3>
          <p>Full control — manage users, products and suppliers.</p>
        </div>
      </div>
    </div>
  );
}
