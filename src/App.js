import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import Home from "./pages/Home";
import Signup from "./pages/Signup";
//import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Stock from "./pages/Stock";
import AdminPanel from "./pages/AdminPanel";

import Navbar from "./components/Navbar";
import RoleRoute from "./components/RoleRoute";

export default function App() {
  return (
    <AuthProvider>
      <div className="app-root">
        <Navbar />
        <main className="main-area">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signup" element={<Signup />} />
            {/* <Route path="/login" element={<Login />} /> */}
            
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />

            <Route
              path="/stock"
              element={
                <RoleRoute roles={["staff", "admin"]}>
                  <Stock />
                </RoleRoute>
              }
            />

            <Route
              path="/admin"
              element={
                <RoleRoute roles={["admin"]}>
                  <AdminPanel />
                </RoleRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </AuthProvider>
  );
}