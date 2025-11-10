import React, { useEffect, useState } from "react";
import { fetchCourses, enroll } from "../api";

type Course = { id: number; title: string; description?: string };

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

  if (loading) return <p>Loading courses...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
  if (!courses) return null;

  return (
    <div>
      <h2>Courses</h2>
      <ul>
        {courses.map((c) => (
          <li key={c.id} style={{ marginBottom: 12 }}>
            <strong>{c.title}</strong>
            <p>{c.description}</p>
            <button onClick={() => handleEnroll(c.id)}>Enroll</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
