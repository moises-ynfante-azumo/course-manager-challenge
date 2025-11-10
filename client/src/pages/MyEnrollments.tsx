import React, { useEffect, useState } from "react";
import { fetchEnrollments } from "../api";

type Enrollment = {
  id: number;
  course: { id: number; title: string; description?: string };
};

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="space-y-6 max-w-4xl mx-auto">{children}</div>
);

export default function MyEnrollments() {
  const [enrollments, setEnrollments] = useState<Enrollment[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    const userId = Number(localStorage.getItem("userId") ?? "1");
    try {
      const data = await fetchEnrollments(userId);
      setEnrollments(data);
    } catch (e: any) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading)
    return <p className="text-blue-600 text-lg">Loading enrollments...</p>;
  if (error)
    return (
      <p className="text-red-600 bg-red-50 p-3 rounded-md border border-red-200">
        {error}
      </p>
    );
  if (!enrollments) return null;

  return (
    <PageWrapper>
      <h2 className="text-3xl font-bold text-slate-800">My Enrollments</h2>
      {enrollments.length === 0 ? (
        <div className="bg-slate-100 p-8 rounded-lg text-center">
          <p className="text-slate-600 text-lg">You have no enrollments yet.</p>
          <p className="text-slate-500 text-sm mt-2">
            Browse the courses page to enroll in a course!
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {enrollments.map((e) => (
            <div
              key={e.id}
              className="bg-white p-6 rounded-lg shadow-md border border-slate-200"
            >
              <h3 className="text-xl font-semibold text-slate-800 mb-2">
                {e.course.title}
              </h3>
              <p className="text-slate-600">{e.course.description}</p>
            </div>
          ))}
        </div>
      )}
    </PageWrapper>
  );
}
