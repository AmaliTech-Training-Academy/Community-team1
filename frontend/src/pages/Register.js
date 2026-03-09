import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";

const UserIcon = ({ error }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${error ? "text-error-text" : "text-body-secondary"}`}>
    <circle cx="12" cy="8" r="5" />
    <path d="M20 21a8 8 0 0 0-16 0" />
  </svg>
);

const MailIcon = ({ error }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${error ? "text-error-text" : "text-body-secondary"}`}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const LockIcon = ({ error }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${error ? "text-error-text" : "text-body-secondary"}`}>
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const EyeOffIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
    <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
    <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
    <path d="m2 2 20 20" />
  </svg>
);

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EMAIL_RE = /\S+@\S+\.\S+/;
const MIN_PASSWORD_LENGTH = 6;

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const navigate = useNavigate();
  const { login } = useAuth();

  const validate = () => {
    const errors = {};
    if (!name.trim()) {
      errors.name = "Full name is required";
    }
    if (!email.trim()) {
      errors.email = "Email is required";
    } else if (!EMAIL_RE.test(email)) {
      errors.email = "Your email is incorrect";
    }
    if (!password) {
      errors.password = "Password is required";
    } else if (password.length < MIN_PASSWORD_LENGTH) {
      errors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters`;
    }
    return errors;
  };

  const clearFieldError = (field) => {
    if (!fieldErrors[field]) return;
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});
    try {
      const res = await authAPI.register({ name, email, password });
      login(
        { name: res.data.name, email: res.data.email, role: res.data.role },
        res.data.token
      );
      navigate("/");
    } catch {
      setFieldErrors({ email: "Email may already be in use" });
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-[428px] px-6 py-6 md:rounded-3xl md:border md:border-stroke-default md:px-8">
        <div className="flex flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-8">
            <img src="/assets/Logo.svg" alt="Ping" className="h-[38px] w-[100px]" />
            <div className="text-center leading-normal">
              <h1 className="font-poppins text-[32px] font-semibold leading-[1.5] text-header-primary">
                Create account
              </h1>
              <p className="text-base font-medium text-body-secondary">
                Join your neighborhood community
              </p>
            </div>
          </div>

          <form
            id="register-form"
            onSubmit={handleSubmit}
            className="flex w-full flex-col gap-[30px]"
            noValidate
          >
            <div className="flex flex-col gap-4">
              {/* Name */}
              <fieldset className="flex flex-col gap-2">
                <label
                  htmlFor="register-input-name"
                  className="text-sm font-medium text-dark-blue"
                >
                  Full Name
                </label>
                <div
                  className={`flex items-center gap-2.5 rounded-lg border px-4 py-3 ${
                    fieldErrors.name
                      ? "border-error-stroke bg-error-bg"
                      : "border-stroke-medium bg-overlay-primary"
                  }`}
                >
                  <UserIcon error={!!fieldErrors.name} />
                  <input
                    id="register-input-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearFieldError("name");
                    }}
                    placeholder="John Doe"
                    aria-invalid={!!fieldErrors.name}
                    aria-describedby={fieldErrors.name ? "register-error-name" : undefined}
                    className={`flex-1 border-0 bg-transparent text-sm focus:outline-none ${
                      fieldErrors.name
                        ? "text-error-text placeholder:text-error-text"
                        : "text-dark-blue placeholder:text-body-tertiary"
                    }`}
                  />
                </div>
                {fieldErrors.name && (
                  <p id="register-error-name" className="text-sm leading-tight text-error-text" role="alert">
                    {fieldErrors.name}
                  </p>
                )}
              </fieldset>

              {/* Email */}
              <fieldset className="flex flex-col gap-2">
                <label
                  htmlFor="register-input-email"
                  className="text-sm font-medium text-dark-blue"
                >
                  Email
                </label>
                <div
                  className={`flex items-center gap-2.5 rounded-lg border px-4 py-3 ${
                    fieldErrors.email
                      ? "border-error-stroke bg-error-bg"
                      : "border-stroke-medium bg-overlay-primary"
                  }`}
                >
                  <MailIcon error={!!fieldErrors.email} />
                  <input
                    id="register-input-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearFieldError("email");
                    }}
                    placeholder="your@example.com"
                    aria-invalid={!!fieldErrors.email}
                    aria-describedby={fieldErrors.email ? "register-error-email" : undefined}
                    className={`flex-1 border-0 bg-transparent text-sm focus:outline-none ${
                      fieldErrors.email
                        ? "text-error-text placeholder:text-error-text"
                        : "text-dark-blue placeholder:text-body-tertiary"
                    }`}
                  />
                </div>
                {fieldErrors.email && (
                  <p id="register-error-email" className="text-sm leading-tight text-error-text" role="alert">
                    {fieldErrors.email}
                  </p>
                )}
              </fieldset>

              {/* Password */}
              <fieldset className="flex flex-col gap-2">
                <label
                  htmlFor="register-input-password"
                  className="text-sm font-medium text-dark-blue"
                >
                  Password
                </label>
                <div
                  className={`flex items-center gap-2.5 rounded-lg border px-4 py-3 ${
                    fieldErrors.password
                      ? "border-error-stroke bg-error-bg"
                      : "border-stroke-medium bg-overlay-primary"
                  }`}
                >
                  <LockIcon error={!!fieldErrors.password} />
                  <input
                    id="register-input-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      clearFieldError("password");
                    }}
                    placeholder="Min 6 characters"
                    aria-invalid={!!fieldErrors.password}
                    aria-describedby={fieldErrors.password ? "register-error-password" : undefined}
                    className={`flex-1 border-0 bg-transparent text-sm focus:outline-none ${
                      fieldErrors.password
                        ? "text-error-text placeholder:text-error-text"
                        : "text-dark-blue placeholder:text-body-tertiary"
                    }`}
                  />
                  <button
                    id="register-btn-toggle-password"
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-body-secondary transition-colors hover:text-dark-blue"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeIcon /> : <EyeOffIcon />}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p id="register-error-password" className="text-sm leading-tight text-error-text" role="alert">
                    {fieldErrors.password}
                  </p>
                )}
              </fieldset>
            </div>

            <div className="flex flex-col items-center gap-5">
              <button
                id="register-btn-submit"
                type="submit"
                className="w-full rounded-lg bg-dark-blue px-5 py-2.5 text-sm font-medium text-bg-light transition-colors hover:bg-dark-blue-hover active:opacity-90"
              >
                Create Account
              </button>
              <p className="text-sm font-medium text-body-secondary">
                Already have an account?{" "}
                <Link
                  id="register-link-login"
                  to="/login"
                  className="p-2 text-header-orange underline hover:opacity-80"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
