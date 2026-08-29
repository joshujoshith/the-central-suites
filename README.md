# The Central Suites

A full-stack MERN hotel & event management platform.

**Stay. Celebrate. Experience.**

## Tech Stack

- **Frontend:** React (Vite), JavaScript, React Router, Tailwind CSS, Axios, Lucide React, Recharts
- **Backend:** Node.js, Express, REST API, JWT, bcryptjs, Mongoose
- **Database:** MongoDB

## Project Structure

```
the-central-suites/
├── client/          # React + Vite frontend
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── layouts/
│       ├── hooks/
│       ├── context/
│       ├── services/
│       ├── utils/
│       └── assets/
└── server/          # Node + Express backend
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── services/
    └── utils/
```

## Completed Phases

- **Phase 1 — Project Setup:** React/Vite + Tailwind frontend, Express backend,
  CORS, logging, centralized error handling, MongoDB connection, env templates, git.
- **Phase 2 — Public Website:** Home, Rooms, Room Details, Events & Banquets,
  Venue Details, Packages, Gallery (with lightbox), About, Contact, Login placeholder.
  Uses mock data in `client/src/data/`. Fully responsive premium design.
- **Phase 3 — Backend & Database:** Mongoose models, REST API for public resources,
  controllers, routes, centralized error handling, and a database seed script.
- **Phase 4 — Authentication:** Register, login, logout, JWT (HTTP-only cookie),
  bcrypt hashing, role-based access control, protected routes, and a minimal
  auth-aware navigation (Login/Register/Account pages).
- **Phase 5 — Booking System:** Room & event/venue bookings with availability
  and conflict checking, pricing, booking status + cancellation, a customer
  dashboard (overview, my bookings, profile), and the detail pages wired to the
  backend API.

## API Endpoints

Base URL: `http://localhost:5001/api`

### Auth (Phase 4)

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/auth/register` | Create an account (sets auth cookie) | Public |
| POST | `/auth/login` | Log in (sets auth cookie) | Public |
| POST | `/auth/logout` | Log out (clears cookie) | Public |
| GET | `/auth/me` | Current logged-in user | Protected |
| PUT | `/auth/profile` | Update current user's profile | Protected |

Role middleware (`protect` + `authorize`) is in place and used to guard
protected/admin routes (admin routes come in later phases).

### Bookings (Phase 5)

All booking routes require an authenticated user.

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/bookings` | Create a room or event booking | Protected |
| GET | `/bookings/my` | Current user's bookings (room/event populated) | Protected |
| GET | `/bookings/:id` | Single booking (owner or staff/admin) | Protected |
| PUT | `/bookings/:id/cancel` | Cancel an eligible booking | Protected |

Availability & pricing logic lives in `server/services/bookingService.js`
(room-date overlap and venue-date conflict detection, capacity validation,
and price calculation).

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | `/health` | Health check | Public |
| GET | `/rooms` | List rooms (filters: `category`, `featured`, `available`) | Public |
| GET | `/rooms/:id` | Room details | Public |
| GET | `/rooms/slug/:slug` | Room details by slug (used by the frontend) | Public |
| GET | `/venues` | List venues (filters: `eventType`, `featured`, `available`) | Public |
| GET | `/venues/:id` | Venue details | Public |
| GET | `/venues/slug/:slug` | Venue details by slug (used by the frontend) | Public |
| GET | `/events` | List events (filters: `eventType`, `status`) | Public |
| GET | `/events/:id` | Event details | Public |
| GET | `/packages` | List event packages | Public |
| GET | `/gallery` | List gallery images (filter: `category`) | Public |
| GET | `/reviews` | List reviews | Public |
| POST | `/reviews` | Create a review | Public |
| POST | `/contact` | Submit a contact enquiry (stored in MongoDB) | Public |

Protected (auth) and admin-only routes arrive in later phases.

## Environment Variables

Never commit real `.env` files. Copy the examples and fill in values:

- `client/.env.example`
- `server/.env.example`

## Run the frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs at http://localhost:5173

## Run the backend

```bash
cd server
npm install
npm run dev
```

Backend runs at http://localhost:5001 (health check: http://localhost:5001/api/health)

Requires a running MongoDB. Set `MONGO_URI` in `server/.env` (the local example
already points to `mongodb://127.0.0.1:27017/the-central-suites`).

## Seed the database

Populates rooms, venues, packages, gallery images and reviews from the mock data
(safe to run repeatedly - uses upserts):

```bash
cd server
npm run seed
```
