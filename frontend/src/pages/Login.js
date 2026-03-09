import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await authAPI.login({ email, password });
      login(
        { name: res.data.name, email: res.data.email, role: res.data.role },
        res.data.token
      );
      navigate("/");
    } catch {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="mx-auto w-full max-w-[400px] pt-12">
      <h1 className="text-xl font-semibold text-dark-blue">Login</h1>
      {error && (
        <p className="mt-2 text-sm text-error-heading" role="alert">{error}</p>
      )}
      <form id="login-form" onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
        <input
          id="login-input-email"
          type="email"
          placeholder="Email"
          aria-label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full rounded-lg border border-stroke-medium bg-overlay-primary px-4 py-3 text-sm text-dark-blue placeholder:text-body-secondary"
        />
        <input
          id="login-input-password"
          type="password"
          placeholder="Password"
          aria-label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full rounded-lg border border-stroke-medium bg-overlay-primary px-4 py-3 text-sm text-dark-blue placeholder:text-body-secondary"
        />
        <button
          id="login-btn-submit"
          type="submit"
          className="w-full rounded-lg bg-dark-blue px-5 py-3 text-sm font-medium text-bg-light transition-colors hover:bg-dark-blue-hover active:opacity-90"
        >
          Login
        </button>
      </form>
      <p className="mt-4 text-sm text-body-secondary">
        Don't have an account?{" "}
        <Link id="login-link-register" to="/register" className="font-medium text-dark-blue hover:underline">
          Register
        </Link>
      </p>
    </div>
  );
};

export default Login;
