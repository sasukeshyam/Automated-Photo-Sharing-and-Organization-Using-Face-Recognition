import { Link } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";
import React from "react";

export default function Navbar() {
  const { user, logout } = useAuthStore();

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light container">
      <div className="container-fluid">
        <Link to="/" className="navbar-brand">
          FACE APP
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0"></ul>
          <div className="d-flex">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {user ? (
                <>
                  <Link to="/gallery" className="nav-link">
                    Gallery
                  </Link>
                  <Link to="/upload" className="nav-link">
                    Upload
                  </Link>
                  <Link to="/profile" className="nav-link">
                    Profile
                  </Link>
                  <button
                    type="button"
                    onClick={logout}
                    className="btn btn-primary"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <li className="nav-item">
                    <Link to="/login" className="nav-link">
                      Login
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/register" className="nav-link">
                      Register
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}
