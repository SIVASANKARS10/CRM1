# Pulse CRM — Enterprise Lead Management Platform

A full-stack CRM application: **React + TypeScript frontend** and a **Node.js + Express + MongoDB backend** with JWT authentication and role-based access control.

The frontend works in two modes:
- **Demo Mode** (default) — runs entirely on mock data, no backend required. Great for previewing the UI instantly.
- **Live Mode** — connects to the real API below for persistent data, real authentication, and multi-user support. A badge in the top bar shows which mode is active.

---

## Project Structure

```
pulse-crm/
├── src/              # React frontend
│   ├── components/   # Layout, UI, and shared components
│   ├── contexts/      # App state (auto-detects backend connection)
│   ├── data/           # Mock data (used in Demo Mode)
│   ├── lib/             # api.ts — API client, utils.ts — helpers
│   ├── pages/           # Dashboard, Leads, Analytics, Calendar, Users, Settings
│   └── types/            # Shared TypeScript types
├── server/            # Node.js + Express + MongoDB backend
│   ├── config/          # Database connection
│   ├── controllers/    # Route handlers / business logic
│   ├── middleware/      # Auth (JWT), validation, error handling
│   ├── models/            # Mongoose schemas (User, Lead, Task, Activity, etc.)
│   ├── routes/             # Express route definitions
│   ├── index.js             # Server entry point
│   └── seed.js               # Populates the DB with demo data
└── ...
```

---

## Quick Start — Frontend Only (Demo Mode)

No backend or database needed.

```bash
npm install
npm run dev
```

Open http://localhost:5173 — the app runs fully on mock data.

---

## Full Stack Setup — Frontend + Backend (Live Mode)

### 1. Set up MongoDB

Use a local install or a free MongoDB Atlas cluster (mongodb.com/cloud/atlas/register). Copy your connection string.

### 2. Configure & start the backend

```bash
cd server
cp .env.example .env
# edit .env and set MONGO_URI to your connection string, and a strong JWT_SECRET
npm install
npm run seed     # populates the database with demo users, leads, tasks, etc.
npm run dev       # starts the API on http://localhost:5000
```

Seeded login credentials (after running `npm run seed`):
```
Email:    alex@pulsecrm.io
Password: password123
```

### 3. Configure & start the frontend

```bash
# from the project root
cp .env.example .env
# VITE_API_URL=http://localhost:5000/api  (already set by default)
npm install
npm run dev
```

Open http://localhost:5173, log in with the seeded credentials, and the top bar will show **"Live Data"** instead of "Demo Mode" — confirming you're talking to the real backend.

---

## API Overview

All endpoints are prefixed with `/api`. Protected routes require `Authorization: Bearer <token>`.

| Resource | Endpoints |
|---|---|
| **Auth** | `POST /auth/register`, `POST /auth/login`, `GET /auth/me` |
| **Leads** | `GET/POST /leads`, `GET/PUT/DELETE /leads/:id`, `POST /leads/bulk-delete`, `POST /leads/bulk-assign`, `GET /leads/stats/summary` |
| **Activities** | `GET/POST /activities` |
| **Tasks** | `GET/POST /tasks`, `PUT/DELETE /tasks/:id` |
| **Users** | `GET /users`, `POST /users/invite`, `PUT /users/:id`, `PUT /users/:id/toggle-active` |
| **Notifications** | `GET /notifications`, `PUT /notifications/:id/read`, `PUT /notifications/read-all` |
| **Analytics** | `GET /analytics/monthly`, `/sources`, `/pipeline`, `/team` |

### Roles & Permissions

- **admin** — full access to everything, including user management and deleting leads
- **manager** — can view/manage all leads, assign leads, view analytics, but can't manage users
- **executive** — can only view/manage their own assigned leads

---

## Tech Stack

**Frontend:** React 18, TypeScript, Vite, Tailwind CSS, React Router, Recharts, Lucide React
**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcrypt, express-validator, helmet, rate limiting

---

## Build for Production

```bash
# Frontend
npm run build      # outputs to dist/

# Backend
cd server
npm start           # runs index.js directly (no nodemon)
```

## License

MIT
