import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-cine-panel border-b border-white/10">
      <Link to="/" className="text-xl font-bold text-cine-accent tracking-wide">
        CineFlow AI
      </Link>

      <div className="flex items-center gap-4 text-sm">
        {isAuthenticated ? (
          <>
            <span className="text-cine-muted">Hi, {user?.name}</span>
            <Link to="/new-project" className="hover:text-cine-accent">New Project</Link>
            <button onClick={logout} className="hover:text-cine-accent">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-cine-accent">Login</Link>
            <Link to="/register" className="hover:text-cine-accent">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
