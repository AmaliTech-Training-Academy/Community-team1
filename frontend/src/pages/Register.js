import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await authAPI.register({ name, email, password });
      login(
        { name: res.data.name, email: res.data.email, role: res.data.role },
        res.data.token
      );
      navigate("/");
    } catch {
      setError("Registration failed. Email may already be in use.");
    }
  };

  return (
    <div className="mx-auto w-full max-w-[400px] pt-12">
      <h1 className="text-xl font-semibold text-dark-blue">Register</h1>
      {error && (
        <p className="mt-2 text-sm text-error-heading" role="alert">{error}</p>
      )}
      <form id="register-form" onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
        <input
          id="register-input-name"
          type="text"
          placeholder="Full Name"
          aria-label="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full rounded-lg border border-stroke-medium bg-overlay-primary px-4 py-3 text-sm text-dark-blue placeholder:text-body-secondary"
        />
        <input
          id="register-input-email"
          type="email"
          placeholder="Email"
          aria-label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full rounded-lg border border-stroke-medium bg-overlay-primary px-4 py-3 text-sm text-dark-blue placeholder:text-body-secondary"
        />
        <input
          id="register-input-password"
          type="password"
          placeholder="Password (min 6 chars)"
          aria-label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full rounded-lg border border-stroke-medium bg-overlay-primary px-4 py-3 text-sm text-dark-blue placeholder:text-body-secondary"
        />
        <button
          id="register-btn-submit"
          type="submit"
          className="w-full rounded-lg bg-dark-blue px-5 py-3 text-sm font-medium text-bg-light transition-colors hover:bg-dark-blue-hover active:opacity-90"
        >
          Register
        </button>
      </form>
      <p className="mt-4 text-sm text-body-secondary">
        Already have an account?{" "}
        <Link id="register-link-login" to="/login" className="font-medium text-dark-blue hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
};

export default Register;
