import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ChartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="12" width="4" height="9" rx="1" />
    <rect x="10" y="8" width="4" height="13" rx="1" />
    <rect x="17" y="3" width="4" height="18" rx="1" />
  </svg>
);

const LogOutIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

function getInitials(name) {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="border-b border-stroke-default bg-bg-light">
      <div className="mx-auto flex max-w-content items-center justify-between px-5 py-2.5">
        <Link to="/" id="nav-link-home" className="block" aria-label="Ping home">
          <img src="/assets/Logo.svg" alt="Ping" className="h-[38px] w-[100px]" />
        </Link>

        <div className="flex items-center gap-5">
          {user ? (
            <>
              <button
                id="nav-btn-analytics"
                type="button"
                className="flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-dark-blue transition-colors hover:bg-overlay-primary active:bg-stroke-default"
              >
                <ChartIcon />
                <span>Analytics</span>
              </button>

              <div className="flex items-center gap-2.5">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-avatar-gray text-xs font-medium text-bg-sidebar"
                  aria-hidden="true"
                >
                  {getInitials(user.name)}
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-semibold leading-[14px] text-dark-blue">
                    {user.name}
                  </span>
                  <span className="text-xs font-normal leading-[12px] text-body-secondary">
                    {user.email}
                  </span>
                </div>
              </div>

              <button
                id="nav-btn-logout"
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-error-heading transition-colors hover:bg-red-50 active:bg-red-100"
              >
                <LogOutIcon />
                <span>Log out</span>
              </button>
            </>
          ) : (
            <>
              <Link
                id="nav-link-login"
                to="/login"
                className="rounded-lg px-5 py-2.5 text-sm font-medium text-dark-blue transition-colors hover:bg-overlay-primary active:bg-stroke-default"
              >
                Login
              </Link>
              <Link
                id="nav-link-register"
                to="/register"
                className="rounded-lg bg-dark-blue px-5 py-2.5 text-sm font-medium text-bg-light transition-colors hover:bg-dark-blue-hover active:opacity-90"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
