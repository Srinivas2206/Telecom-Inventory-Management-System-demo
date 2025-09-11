import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./signupdes.css"; // keep same CSS

export default function AuthPage() {
  const { login, signup } = useAuth();
  const nav = useNavigate();

  const [isSignUp, setIsSignUp] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    let res;
    if (isSignUp) {
      res = await signup({ username, email, password, role });
    } else {
      res = await login({ email, password });
    }
    if (res.success) {
      nav("/dashboard");
    } else {
      setError(res.message || (isSignUp ? "Signup failed" : "Login failed"));
    }
  };

  return (
    <div className="auth-page">
      {/* container toggles "active" instead of "right-panel-active" */}
      <div className={`container ${isSignUp ? "active" : ""}`} id="container">

        {/* Signup */}
        <div className="form-container sign-up">
          <form onSubmit={handleSubmit}>
            <h1>Create Account</h1>
            <span>or use your email for registration</span>
            <div className="infield">
              <input
                type="text"
                placeholder="Name"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="infield">
              <input
                type="email"
                placeholder="Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="infield">
              <input
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="infield">
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="user">User</option>
                <option value="staff">Staff</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            {error && isSignUp && <div style={{ color: "red" }}>{error}</div>}
            <button type="submit">Sign Up</button>
          </form>
        </div>

        {/* Login */}
        <div className="form-container sign-in">
          <form onSubmit={handleSubmit}>
            <h1>Sign in</h1>
            <span>or use your account</span>
            <div className="infield">
              <input
                type="email"
                placeholder="Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="infield">
              <input
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {error && !isSignUp && <div style={{ color: "red" }}>{error}</div>}
            <button type="submit">Sign In</button>
          </form>
        </div>

        {/* Toggle panels */}
        <div className="toggle-container">
          <div className="toggle">
            <div className="toggle-panel toggle-left">
              <h1>Welcome Back!</h1>
              <p>To keep connected with us please login with your personal info</p>
              <button type="button" onClick={() => setIsSignUp(false)}>
                Sign In
              </button>
            </div>
            <div className="toggle-panel toggle-right">
              <h1>Hello, Creator!</h1>
              <p>Enter your personal details and start your journey with us</p>
              <button type="button" onClick={() => setIsSignUp(true)}>
                Sign Up
              </button>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
