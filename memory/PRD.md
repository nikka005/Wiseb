# Wiseb (Wise Clone) — PRD

## Original problem statement
Run the existing repo: https://github.com/nikka005/Wiseb.git — preview only.

## Architecture
- Backend: FastAPI + Motor (MongoDB) at /app/backend/server.py, prefixed `/api`
- Frontend: React (CRA + Craco) at /app/frontend
- DB: MongoDB (collections: admin_users, settings, currencies, transactions)
- Auth: JWT (python-jose + passlib bcrypt) for admin endpoints

## Done (this session)
- Cloned repo into /app/Wiseb and copied backend + frontend into /app/{backend,frontend}
- Preserved /app/backend/.env and /app/frontend/.env (MONGO_URL, DB_NAME, REACT_APP_BACKEND_URL)
- Installed python-jose, passlib, bcrypt 4.1.3
- Restarted supervisor; verified API endpoints (`/api/`, `/api/settings`, `/api/currencies`) respond and DB seeded
- Verified UI renders home page with seeded data

## Default admin credentials
- Username: admin
- Password: admin123
- Login route: /admin/login (frontend), POST /api/admin/login (backend)

## Backlog / Next
- Optional: run testing_agent_v3 for full e2e validation
- Optional: customize seed data, theme, or add new features per user request
