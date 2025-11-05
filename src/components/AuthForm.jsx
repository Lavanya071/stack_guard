import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import "../styles/Layout.css";

export default function AuthForm() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState("signup");
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.email) errs.email = "Email required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Email invalid";
    if (!form.password) errs.password = "Password required";
    if (mode === "signup") {
      if (!form.firstName) errs.firstName = "First name required";
      if (!form.lastName) errs.lastName = "Last name required";
      if (form.password !== form.confirmPassword) errs.confirmPassword = "Passwords must match";
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length) return setErrors(v);
    setErrors({});
    if (mode === "signin") login(form.email, form.password);
    else register(form.email, form.password, form.firstName, form.lastName);
  };

  return (
    <div className="page-container">
      <div className="left-panel">
      </div>
      <div className="right-panel">
        <div className="header">
          <img src="data:image/jpeg;base64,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" alt="Stackguard Logo" className="logo" />
          <h1>Stackguard</h1>
        </div>
        <h2>{mode === "signup" ? "Welcome to Stackguard" : "Welcome back"}</h2>
        <p className="subtitle">Secure your codebase with advanced secret scanning</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "signup" && (
            <div className="inputs-row">
              <input name="firstName" placeholder="First Name" value={form.firstName} onChange={handleChange} className={errors.firstName ? "error" : ""} />
              <input name="lastName" placeholder="Last Name" value={form.lastName} onChange={handleChange} className={errors.lastName ? "error" : ""} />
            </div>
          )}
          <input name="email" placeholder="Email ID" value={form.email} onChange={handleChange} className={errors.email ? "error" : ""} />
          <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} className={errors.password ? "error" : ""} />
          {mode === "signup" && <input type="password" name="confirmPassword" placeholder="Confirm Password" value={form.confirmPassword} onChange={handleChange} className={errors.confirmPassword ? "error" : ""} />}
          <button type="submit" className="primary-btn">{mode === "signup" ? "Create Account" : "Sign In"}</button>

          {mode === "signup" && (
            <p className="disclaimer">
              By continuing, you agree to our <a href="/terms">Terms</a> and <a href="/privacy">Privacy Policy</a>.
            </p>
          )}

          <p className="toggle-text">
            {mode === "signup" ? "Already have an account?" : "Don’t have an account?"}{" "}
            <span className="toggle-link" onClick={() => setMode(mode === "signup" ? "signin" : "signup")}>
              {mode === "signup" ? "Sign In" : "Create Account"}
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}
