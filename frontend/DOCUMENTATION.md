# Frontend Documentation — Hostel Management System

## 1. Overview
The `frontend` branch contains the web user interface for the **Hostel Management System**. It is placed inside the `frontend/` directory so that changes can be merged into `main` via Pull Requests without conflicting with `backend/` or `database/`.

## 2. Folder Structure
```text
frontend/
├── DOCUMENTATION.md   # Frontend architecture, setup, and workflow guide
├── .gitignore         # Ignores OS/editor artifacts and optional dependencies
├── index.html         # Single-page application shell and section views
├── css/
│   └── styles.css     # Responsive layout, cards, tables, and form styles
└── js/
    ├── api.js         # Centralized REST API client for backend endpoints
    └── app.js         # UI rendering, navigation, and form submission handlers
```

## 3. Core Features
- **Dashboard Summary:** Displays live counts for rooms, students, unpaid fees, and open complaints.
- **Rooms Management:** View room numbers, capacity, occupancy, and monthly rent; add new rooms.
- **Students Management:** Register students, assign rooms, and track contact details.
- **Fee Payments:** Record monthly fee payments and track paid/pending statuses.
- **Complaints:** Submit and view student maintenance complaints.

## 4. API Integration
By default, `frontend/js/api.js` points to `http://localhost:5000/api`.
Update `API_BASE_URL` in `frontend/js/api.js` if the backend runs on a different host or port.

## 5. How to Run Locally
1. Start the backend server (from the `backend/` folder).
2. Open `frontend/index.html` directly in a browser, or serve it with any static server:
   ```bash
   npx serve frontend
   # or
   python -m http.server 3000 --directory frontend
   ```

## 6. Branch & Pull Request Workflow
- Commit frontend changes only on `frontend` (or feature branches created from `frontend`).
- Keep all frontend files inside `frontend/`.
- Open a **Pull Request** from `frontend` -> `main` when ready for review and merge.
