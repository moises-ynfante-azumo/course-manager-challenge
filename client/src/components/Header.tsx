import React from "react";
import { Link } from "react-router-dom";

// Simple header — toggling user is done via local state for this challenge
export default function Header() {
  const currentUserId = Number(localStorage.getItem("userId") ?? "1");

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20,
      }}
    >
      <h1>Course Manager</h1>
      <nav>
        <Link to="/">Courses</Link> |{" "}
        <Link to="/my-enrollments">My Enrollments</Link>
      </nav>
      <div>
        <label style={{ marginRight: 8 }}>User:</label>
        <select
          value={currentUserId}
          onChange={(e) => localStorage.setItem("userId", e.target.value)}
        >
          <option value={1}>Alice (1)</option>
          <option value={2}>Bob (2)</option>
        </select>
      </div>
    </header>
  );
}
