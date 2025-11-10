import React, { useEffect, useState } from "react";
import { fetchCourses, enroll } from "../api";

type Course = { id: number; title: string; description?: string };

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <main className="space-y-6 max-w-4xl mx-auto">{children}</main>
);

export default function Courses() {
  const [courses, setCourses] = useState<Course[] | null>(null);

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleEnroll = async (courseId: number) => {
    const userId = Number(localStorage.getItem("userId") ?? "1");
    await enroll(userId, courseId);
    alert("Enrolled successfully — check My Enrollments");
  };

  if (!courses) return null;

  return (
    <PageWrapper>
      <h2 className="text-3xl font-bold text-slate-800">Courses</h2>
      <div className="grid gap-4">
        {courses.map((c) => (
          <div
            key={c.id}
            className="bg-white p-6 rounded-lg shadow-md border border-slate-200 hover:shadow-lg transition-shadow"
          >
            <h3 className="text-xl font-semibold text-slate-800 mb-2">
              {c.title}
            </h3>
            <p className="text-slate-600 mb-4">{c.description}</p>
            <button
              onClick={() => handleEnroll(c.id)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Enroll
            </button>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}
