import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, needsConfig = false, needsPublicKey = false }) {
  const { user, configKey, publicKey } = useAuth();
  if (!user) return <Navigate to="/" />;
  if (needsConfig && !configKey) return <Navigate to="/config" />;
  if (needsPublicKey && !publicKey) return <Navigate to="/verify-key" />;
  return children;
}
