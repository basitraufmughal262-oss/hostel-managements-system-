# Database Documentation — Hostel Management System

## 1. Overview
The `database` branch contains the relational MySQL schema, seed data, and operational SQL queries for the **Hostel Management System**. All files live under `database/` so Pull Requests from `database` -> `main` merge cleanly without conflicting with `frontend/` or `backend/`.

## 2. Folder Structure
```text
database/
├── DOCUMENTATION.md   # Schema design, relationships, and setup guide
├── .gitignore         # Ignores local SQL dumps, backups, and env files
├── schema.sql         # Database creation and table definitions (DDL)
├── seed.sql           # Sample records for local development and testing
└── queries.sql        # Common operational and reporting SQL queries
```

## 3. Tables & Relationships
- **`rooms`**: Stores hostel rooms (`room_number`, `capacity`, `occupied_beds`, `monthly_rent`, `status`).
- **`students`**: Stores registered students (`full_name`, `email`, `phone`, `room_id`, `check_in_date`). Links to `rooms(id)` via `room_id`.
- **`fee_payments`**: Tracks monthly hostel fees (`student_id`, `amount`, `billing_month`, `status`, `paid_at`). Links to `students(id)`.
- **`complaints`**: Tracks maintenance/hostel complaints (`student_id`, `title`, `description`, `status`). Links to `students(id)`.
- **`staff`**: Stores hostel staff/warden contacts (`full_name`, `role`, `phone`, `email`).

## 4. Setup Instructions
Run the schema and optional seed scripts in MySQL:
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

## 5. Branch & Pull Request Workflow
- Commit schema, migration, and query updates only on `database` (or feature branches created from `database`).
- Keep all database files inside `database/`.
- Open a **Pull Request** from `database` -> `main` when ready for review and merge.
