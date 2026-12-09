const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
  } catch {
    throw new Error("Cannot reach the student API. Check that the backend is running.");
  }

  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const details = Array.isArray(body.details) ? ` ${body.details.join(" ")}` : "";
    throw new Error(`${body.error || "The request failed."}${details}`);
  }
  return body;
}

export async function getStudents() {
  const body = await request("/students");
  return body.students;
}

export async function getStudent(id) {
  const body = await request(`/students/${encodeURIComponent(id)}`);
  return body.student;
}

export async function createStudent(student) {
  const body = await request("/students", {
    method: "POST",
    body: JSON.stringify(student),
  });
  return body.student;
}

export async function updateStudent(id, student) {
  const body = await request(`/students/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(student),
  });
  return body.student;
}

export async function deleteStudent(id) {
  return request(`/students/${encodeURIComponent(id)}`, { method: "DELETE" });
}
