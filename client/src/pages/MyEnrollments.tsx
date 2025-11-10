import React, { useEffect, useState } from "react";
import { fetchEnrollments } from "../api";

type Enrollment = {
  id: number;
  course: { id: number; title: string; description?: string };
};

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <main className="space-y-6 max-w-4xl mx-auto">{children}</main>
);

export default function MyEnrollments() {
  const [enrollments, setEnrollments] = useState<Enrollment[] | null>(null);

  const load = async () => {
    const userId = Number(localStorage.getItem("userId") ?? "1");
    const data = await fetchEnrollments(userId);
    setEnrollments(data);
  };

  useEffect(() => {
    load();
  }, []);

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
