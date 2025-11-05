import React, { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [configKey, setConfigKey] = useState(null);
  const [publicKey, setPublicKey] = useState(null);
  const navigate = useNavigate();

  const login = (email, password) => {
    setUser({ email, firstName: "User" });
    navigate("/config");
  };

  const register = (email, password, firstName, lastName) => {
    setUser({ email, firstName, lastName });
    navigate("/config");
  };

  const saveConfig = (key) => {
    if (key.length >= 100 && key.length <= 1000) {
      setConfigKey(key);
      navigate("/verify-key");
    } else {
      alert("Key must be between 100–1000 characters.");
    }
  };

  const verifyPublicKey = (key) => {
    if (!key.trim()) {
      alert("Public key required");
      return;
    }
    setPublicKey(key);
    navigate("/dashboard");
  };

  const logout = () => {
    setUser(null);
    setConfigKey(null);
    setPublicKey(null);
    navigate("/");
  };

  return (
    <AuthContext.Provider value={{ user, configKey, publicKey, login, register, saveConfig, verifyPublicKey, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
