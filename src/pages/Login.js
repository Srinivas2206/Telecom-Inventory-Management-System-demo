import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const handle = async (e) => {
    e.preventDefault();
    setErr("");
    const res = await login({ email, password });
    if (res.success) {
      nav("/dashboard");
    } else {
      setErr(res.message || "Login failed");
    }
  };

  return (
    <div className="container">
      <form className="form card" onSubmit={handle}>
        <h3>Login</h3>
        <div className="form-row">
          <input className="input" type="email" placeholder="Email" required value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div className="form-row">
          <input className="input" type="password" placeholder="Password" required value={password} onChange={e=>setPassword(e.target.value)} />
        </div>

        {err && <div style={{color:"var(--danger)",marginBottom:8}}>{err}</div>}

        <div style={{display:"flex",gap:8}}>
          <button className="btn" type="submit">Login</button>
        </div>

        <div className="mt helper">Demo accounts: alice@company.com/admin | mohan@company.com/manager | sam@company.com/staff | user@customer.com/user (passwords = email role names)</div>
      </form>
    </div>
  );
}
