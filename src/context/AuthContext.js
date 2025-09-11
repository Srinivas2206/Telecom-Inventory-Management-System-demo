import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../services/api";

/*
AuthContext responsibilities:
- maintain current user { id, username, email, role }
- signUp, login, logout
- persistence via localStorage
*/

const AuthContext = createContext();

const STORAGE_KEY_USER = "tims_user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem(STORAGE_KEY_USER);
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY_USER);
  }, [user]);

  const signup = async ({ username, email, password, role }) => {
    // call mocked API
    const res = await api.createUser({ username, email, password, role });
    if (res.success) {
      setUser({ id: res.user.id, username: res.user.username, email: res.user.email, role: res.user.role });
      return { success: true };
    }
    return { success: false, message: res.message };
  };

  const login = async ({ email, password }) => {
    const res = await api.login({ email, password });
    if (res.success) {
      setUser({ id: res.user.id, username: res.user.username, email: res.user.email, role: res.user.role });
      return { success: true };
    }
    return { success: false, message: res.message };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
