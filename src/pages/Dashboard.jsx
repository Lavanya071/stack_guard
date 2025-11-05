import React from "react";
import { useAuth } from "../context/AuthContext";
import "../styles/Layout.css";

export default function Dashboard() {
  const { user, logout } = useAuth();
  return (
    <div className="page-containerr">
      <div className="page-top-leftt">
        <h1>Hello {user?.firstName || "User"}</h1>
        <p>How are you doing today?</p>
      </div>
      <div className="page-dividerr"></div>
    </div>
  );
}
