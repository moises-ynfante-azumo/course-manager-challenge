import React, { useEffect, useState } from "react";
import { fetchEnrollments } from "../api";

type Enrollment = {
  id: number;
  course: { id: number; title: string; description?: string };
};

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

  if (loading) return <p>Loading enrollments...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!enrollments) return null;

  return (
    <div>
      <h2>My Enrollments</h2>
      {enrollments.length === 0 ? (
        <p>You have no enrollments yet.</p>
      ) : (
        <ul>
          {enrollments.map((e) => (
            <li key={e.id}>
              {e.course.title} — {e.course.description}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
