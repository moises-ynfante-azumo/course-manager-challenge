import React, { useEffect, useState } from "react";
import { fetchCourses, enroll } from "../api";

type Course = { id: number; title: string; description?: string };

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="space-y-6 max-w-4xl mx-auto">{children}</div>
);

export default function Courses() {
  const [courses, setCourses] = useState<Course[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetchCourses()
      .then((c) => setCourses(c))
      .catch((e) => setError(String(e)))
      .finally(() => setLoading(false));
  }, []);

  const handleEnroll = async (courseId: number) => {
    setError(null);
    const userId = Number(localStorage.getItem("userId") ?? "1");
    try {
      await enroll(userId, courseId);
      alert("Enrolled successfully — check My Enrollments");
    } catch (e: any) {
      setError(e.message);
    }
  };

  if (loading)
    return <p className="text-blue-600 text-lg">Loading courses...</p>;
  if (error)
    return (
      <p className="text-red-600 bg-red-50 p-3 rounded-md border border-red-200">
        Error: {error}
      </p>
    );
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
