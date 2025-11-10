import React from "react";
import { Link } from "react-router-dom";

// Simple header — toggling user is done via local state for this challenge
export default function Header() {
  const currentUserId = Number(localStorage.getItem("userId") ?? "1");

  return (
    <header className="flex justify-between items-center mb-5 p-4 bg-slate-100 rounded-lg shadow-sm">
      <h1 className="text-2xl font-bold text-slate-800">Course Manager</h1>
      <div className="space-x-4">
        <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium">
          Courses
        </Link>
        <span className="text-slate-400">|</span>
        <Link
          to="/my-enrollments"
          className="text-blue-600 hover:text-blue-800 font-medium"
        >
          My Enrollments
        </Link>
      </div>
      <div className="flex items-center space-x-2">
        <label className="text-slate-700 font-medium">User:</label>
        <select
          value={currentUserId}
          onChange={(e) => localStorage.setItem("userId", e.target.value)}
          className="px-3 py-1 border border-slate-300 rounded-md bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value={1}>Alice (1)</option>
          <option value={2}>Bob (2)</option>
        </select>
      </div>
    </header>
  );
}
