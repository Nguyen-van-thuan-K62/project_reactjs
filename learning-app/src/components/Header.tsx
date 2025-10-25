import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../hooks/useTheme";

export default function Header() {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const nav = useNavigate();

  return (
    <header className="header bg-surface dark:bg-gray-800 shadow-sm">
      <div className="max-w-6xl mx-auto p-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/courses" className="text-lg font-semibold">MyLearning</Link>
          <nav className="hidden md:flex gap-2 text-sm text-gray-600">
            <Link to="/courses">Courses</Link>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={toggle} className="p-2 rounded-md bg-gray-100 dark:bg-gray-700">
            {dark ? "🌙" : "☀️"}
          </button>
          {user ? (
            <>
              <span className="text-sm text-gray-600 dark:text-gray-200">Hi, {user.username}</span>
              <button
                onClick={() => {
                  logout();
                  nav("/login");
                }}
                className="px-3 py-2 border rounded-md text-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="px-3 py-2 border rounded-md text-sm">Login</Link>
          )}
        </div>
      </div>
    </header>
  );
}
