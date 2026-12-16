const API_BASE_URL = "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || `Request failed (${response.status})`);
  }
  return payload;
}

export const api = {
  health: () => request("/health"),
  getRooms: () => request("/rooms"),
  createRoom: (data) => request("/rooms", { method: "POST", body: JSON.stringify(data) }),
  getStudents: () => request("/students"),
  createStudent: (data) => request("/students", { method: "POST", body: JSON.stringify(data) }),
  getFees: () => request("/fees"),
  createFee: (data) => request("/fees", { method: "POST", body: JSON.stringify(data) }),
  getComplaints: () => request("/complaints"),
  createComplaint: (data) => request("/complaints", { method: "POST", body: JSON.stringify(data) }),
};
