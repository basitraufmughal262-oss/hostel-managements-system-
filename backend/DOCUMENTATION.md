# Backend Documentation — Hostel Management System

## 1. Overview
The `backend` branch contains the Node.js + Express REST API for the **Hostel Management System**. All files live under `backend/` so that Pull Requests from `backend` -> `main` merge cleanly alongside `frontend/` and `database/`.

## 2. Folder Structure
```text
backend/
├── DOCUMENTATION.md          # API endpoints, setup, and workflow guide
├── .env.example              # Environment variable template
├── .gitignore                # Ignores node_modules, .env, and logs
├── package.json              # Dependencies and npm scripts
└── src/
    ├── server.js             # Express app initialization and error handling
    ├── config/
    │   └── db.js             # MySQL connection pool configuration
    ├── utils/
    │   └── asyncHandler.js   # Shared async route error wrapper
    └── routes/
        ├── rooms.js          # /api/rooms endpoints
        ├── students.js       # /api/students endpoints
        ├── fees.js           # /api/fees endpoints
        └── complaints.js     # /api/complaints endpoints
```

## 3. Environment Variables
Copy `backend/.env.example` to `backend/.env` and update values:
```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=hostel_management
```

## 4. API Endpoints
- `GET /api/health` — Server and database health check
- `GET /api/rooms` | `POST /api/rooms` — List or create rooms
- `GET /api/students` | `POST /api/students` — List or register students
- `GET /api/fees` | `POST /api/fees` — List or record fee payments
- `GET /api/complaints` | `POST /api/complaints` | `PATCH /api/complaints/:id` — Manage complaints

## 5. How to Run Locally
1. Ensure the MySQL schema from the `database` branch (`database/schema.sql`) is imported.
2. Install dependencies and start the server:
   ```bash
   cd backend
   cp .env.example .env
   npm install
   npm run dev
   ```

## 6. Branch & Pull Request Workflow
- Commit backend changes only on `backend` (or feature branches created from `backend`).
- Keep all backend files inside `backend/`.
- Open a **Pull Request** from `backend` -> `main` when ready for review and merge.
