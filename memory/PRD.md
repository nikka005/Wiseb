# Wiseb — Wise Clone

## Original Problem
User shared GitHub repo https://github.com/nikka005/Wiseb.git and asked to run/preview it.

## What This App Is
A Wise (money transfer) UI clone with:
- Public marketing/dashboard site (Home, Transactions, Cards, Team, Payments)
- Admin panel to edit settings, currencies, transactions, and the update banner

## Tech Stack
- Frontend: React 19 + CRACO + Tailwind + shadcn/ui (radix)
- Backend: FastAPI + Motor (MongoDB) + JWT auth (python-jose, passlib bcrypt)
- DB: MongoDB (local)

## Implemented (May 2026)
- Pulled repo into /app, restored backend/server.py, frontend/src + configs
- Backend running on :8001; auto-seeds settings/currencies/transactions/admin user
- Frontend running on :3000; loads dashboard with seeded data

## Endpoints
- Public: GET /api/settings, /api/currencies, /api/transactions
- Auth: POST /api/admin/login, GET /api/admin/me
- Admin CRUD: PUT /api/admin/settings, /api/admin/currencies/*, /api/admin/transactions/*

## Backlog
- P1: End-to-end testing of admin CRUD flows
- P2: Implement placeholder pages (Cards, Team, Payments sub-pages) with real content
- P2: Add user-facing auth (currently only admin)

## Next Tasks
- Verify admin login + CRUD via testing agent if user requests
