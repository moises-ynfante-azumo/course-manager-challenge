import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Courses from "./pages/Courses";
import MyEnrollments from "./pages/MyEnrollments";
import Header from "./components/Header";

export default function App() {
  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 20 }}>
      <Header />
      <Routes>
        <Route path="/" element={<Courses />} />
        <Route path="/my-enrollments" element={<MyEnrollments />} />
      </Routes>
    </div>
  );
}
