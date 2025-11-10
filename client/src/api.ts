const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:4000/api";

export async function fetchCourses() {
  const res = await fetch(`${API_BASE}/courses`);
  if (!res.ok) throw new Error("Failed to fetch courses");
  return res.json();
}

export async function enroll(userId: number, courseId: number) {
  const res = await fetch(`${API_BASE}/enroll`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, courseId }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to enroll");
  }
  return res.json();
}

export async function fetchEnrollments(userId: number) {
  const res = await fetch(`${API_BASE}/enroll/user/${userId}`);
  if (!res.ok) throw new Error("Failed to fetch enrollments");
  return res.json();
}
