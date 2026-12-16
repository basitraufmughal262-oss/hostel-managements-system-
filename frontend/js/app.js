import { api } from "./api.js";

const SECTION_TITLES = {
  dashboard: "Dashboard",
  rooms: "Rooms Management",
  students: "Students Management",
  fees: "Fee Payments",
  complaints: "Complaints",
};

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showAlert(message, isError = false) {
  const box = document.getElementById("alert-box");
  box.textContent = message;
  box.className = isError ? "alert error" : "alert";
  setTimeout(() => box.classList.add("hidden"), 4000);
}

function renderTable(tbodyId, rows, mapRow) {
  const tbody = document.getElementById(tbodyId);
  if (!rows.length) {
    tbody.innerHTML = '<tr><td colspan="5">No records found.</td></tr>';
    return;
  }
  tbody.innerHTML = rows.map(mapRow).join("");
}

function setupNavigation() {
  const buttons = document.querySelectorAll(".nav-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.section;
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      document.querySelectorAll(".section").forEach((s) => s.classList.remove("active"));
      document.getElementById(`section-${target}`).classList.add("active");
      document.getElementById("page-title").textContent = SECTION_TITLES[target] || target;
    });
  });
}

async function loadAllData() {
  const badge = document.getElementById("status-badge");
  try {
    await api.health();
    badge.textContent = "Backend Online";
    badge.className = "badge online";

    const [rooms, students, fees, complaints] = await Promise.all([
      api.getRooms(),
      api.getStudents(),
      api.getFees(),
      api.getComplaints(),
    ]);

    document.getElementById("stat-rooms").textContent = rooms.length;
    document.getElementById("stat-students").textContent = students.length;
    document.getElementById("stat-pending-fees").textContent = fees.filter((f) => f.status === "pending").length;
    document.getElementById("stat-open-complaints").textContent = complaints.filter((c) => c.status !== "resolved").length;

    renderTable("rooms-tbody", rooms, (r) => `
      <tr>
        <td>${escapeHtml(r.room_number)}</td>
        <td>${escapeHtml(r.capacity)}</td>
        <td>${escapeHtml(r.occupied_beds)}</td>
        <td>${escapeHtml(r.monthly_rent)}</td>
        <td>${escapeHtml(r.status)}</td>
      </tr>
    `);

    renderTable("students-tbody", students, (s) => `
      <tr>
        <td>${escapeHtml(s.id)}</td>
        <td>${escapeHtml(s.full_name)}</td>
        <td>${escapeHtml(s.email)}</td>
        <td>${escapeHtml(s.phone)}</td>
        <td>${escapeHtml(s.room_id ?? "-")}</td>
      </tr>
    `);

    renderTable("fees-tbody", fees, (f) => `
      <tr>
        <td>${escapeHtml(f.id)}</td>
        <td>${escapeHtml(f.student_id)}</td>
        <td>${escapeHtml(f.amount)}</td>
        <td>${escapeHtml(f.billing_month)}</td>
        <td>${escapeHtml(f.status)}</td>
      </tr>
    `);

    renderTable("complaints-tbody", complaints, (c) => `
      <tr>
        <td>${escapeHtml(c.id)}</td>
        <td>${escapeHtml(c.student_id)}</td>
        <td>${escapeHtml(c.title)}</td>
        <td>${escapeHtml(c.status)}</td>
      </tr>
    `);
  } catch (err) {
    badge.textContent = "Backend Offline";
    badge.className = "badge offline";
    showAlert(`Could not load data from backend: ${err.message}`, true);
  }
}

function bindForm(formId, submitFn, successMessage) {
  const form = document.getElementById(formId);
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      await submitFn(data);
      form.reset();
      showAlert(successMessage);
      await loadAllData();
    } catch (err) {
      showAlert(err.message, true);
    }
  });
}

setupNavigation();
bindForm("room-form", (d) => api.createRoom({
  room_number: d.room_number,
  capacity: Number(d.capacity),
  monthly_rent: Number(d.monthly_rent),
}), "Room added successfully.");

bindForm("student-form", (d) => api.createStudent({
  full_name: d.full_name,
  email: d.email,
  phone: d.phone,
  room_id: d.room_id ? Number(d.room_id) : null,
}), "Student registered successfully.");

bindForm("fee-form", (d) => api.createFee({
  student_id: Number(d.student_id),
  amount: Number(d.amount),
  billing_month: d.billing_month,
  status: d.status,
}), "Fee record saved.");

bindForm("complaint-form", (d) => api.createComplaint({
  student_id: Number(d.student_id),
  title: d.title,
  description: d.description,
}), "Complaint submitted.");

loadAllData();
