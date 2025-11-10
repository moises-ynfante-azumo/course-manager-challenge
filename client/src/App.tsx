import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Courses from "./pages/Courses";
import MyEnrollments from "./pages/MyEnrollments";
import Header from "./components/Header";

export default function App() {
  return (
    <div className="mx-auto md:p-6 bg-gray-50 min-h-screen">
      <Header />
      <Routes>
        <Route path="/" element={<Courses />} />
        <Route path="/my-enrollments" element={<MyEnrollments />} />
      </Routes>
    </div>
  );
}
