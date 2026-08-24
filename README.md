# IEEE Computer Society Event Management & Registration Platform

A production-grade, full-stack event management and participant registration platform built specifically for the **IEEE Computer Society Student Branch Chapter**.

---

## 🌟 Key Features

### 1. 🌐 Public Participant Side (Zero Friction)
- **No Login / Account Required**: Participants can browse, explore, and register in under 2 minutes.
- **Event Discovery & Filtering**: Search by keyword, filter by category (Workshops, Hackathons, Seminars, Conferences, Webinars), mode (Offline, Online, Hybrid), and timeframe.
- **Real-Time Capacity & Status**: Visual capacity bars showing registered seats vs limit, countdown to registration deadlines.
- **Atomic Concurrency Protection**: High-volume registration safety using atomic MongoDB operations to prevent overbooking past `maxParticipants`.
- **Duplicate Registration Prevention**: Compound database unique constraint on `(eventId, email)`.
- **Instant Digital Pass**: Unique `IEEECS-YYYY-XXXXX` Registration ID generation, printable/downloadable pass, and automated confirmation email.

### 2. 🛡️ Admin Management Side (Secure & Feature-Rich)
- **JWT & bcrypt Security**: Token-based authentication protecting all administrative APIs.
- **Executive Analytics Dashboard**: Live metrics for Total Events, Active Upcoming Events, Total Registrations, Daily Velocity (7-day area chart via Recharts), Event Category Distribution (Pie chart), and recent registration feeds.
- **Complete Event Lifecycle**: Author, save drafts, publish, open/close registrations, edit, and safely delete events.
- **Participant Roster & Search**: Search attendees by name, email, registration ID, or institution; filter by IEEE membership status and year of study; paginated table with individual record inspection modals.
- **Backend Excel Export**: 1-click generation of styled `.xlsx` workbooks using ExcelJS with official IEEE Computer Society headers and formatted columns.

---

## 🛠️ Architecture & Tech Stack

```
┌─────────────────────────────────────────────────────────────┐
│                 IEEE COMPUTER SOCIETY PLATFORM              │
├──────────────────────────────┬──────────────────────────────┤
│     Public Participant UI    │     Admin Management UI      │
│  (Browse, Filter, Register)  │   (Dashboard, CRUD, Export)  │
├──────────────────────────────┴──────────────────────────────┤
│    Frontend: React 18 + Vite + Tailwind CSS + Lucide Icons  │
│              Recharts + React Router v6 + Axios             │
├─────────────────────────────────────────────────────────────┤
│         Backend: Node.js + Express.js + Mongoose            │
├──────────────────────────────┬──────────────────────────────┤
│   ExcelJS (.xlsx Generator)  │    Nodemailer (SMTP/HTML)    │
├──────────────────────────────┴──────────────────────────────┤
│                     Database: MongoDB Atlas                 │
│         (Compound Unique Indexes & Atomic Increments)       │
└─────────────────────────────────────────────────────────────┘
```

- **Frontend**: React 18, Vite, Tailwind CSS, React Router v6, Lucide React, Axios, Recharts.
- **Backend**: Node.js, Express.js, Mongoose, bcryptjs, jsonwebtoken, express-validator, cors, helmet, morgan, express-rate-limit.
- **Data Services**: ExcelJS, Nodemailer.
- **Database**: MongoDB (Local / Atlas).

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v18+)
- npm (v9+)
- MongoDB running locally or a MongoDB Atlas connection string

---

### Step 1: Clone and Configure Backend

```bash
cd backend
npm install
```

Create/check `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/ieeecs_events
JWT_SECRET=ieeecs_eventman_jwt_secret_key_2026_production_grade_token
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173

# Optional: Email Service (SMTP)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=
EMAIL_PASSWORD=
EMAIL_FROM=IEEE Computer Society <events@ieeecs.org>
```

Seed initial events and administrator:
```bash
npm run seed
```

Default Admin Credentials:
- **Email**: `admin@ieeecs.org`
- **Password**: `Admin@123456`

Start Backend Server:
```bash
npm start
# or for live reload:
npm run dev
```
API runs on `http://localhost:5000` (Health check: `http://localhost:5000/api/health`).

---

### Step 2: Configure and Start Frontend

```bash
cd ../frontend
npm install
```

Create/check `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

Start Frontend Dev Server:
```bash
npm run dev
```
Frontend runs on `http://localhost:5173`.

---

## 📡 REST API Reference

### Public APIs
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Service health status |
| `GET` | `/api/events` | Browse events (search, category, mode, timeframe, sort) |
| `GET` | `/api/events/:id` | Get single event details by ID or Slug |
| `POST` | `/api/events/:id/register` | Register participant (atomic capacity check & duplicate prevention) |
| `GET` | `/api/events/:id/check-registration` | Check existing registration by email |

### Admin Authentication & Profile
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/login` | Public | Admin login, returns JWT token |
| `GET` | `/api/auth/me` | JWT | Get authenticated admin profile |
| `PUT` | `/api/auth/profile` | JWT | Update name or change password |

### Admin Management APIs
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/admin/dashboard` | JWT | Aggregate statistics, trends, and recent registrations |
| `GET` | `/api/admin/events` | JWT | List all events (including drafts and internal counts) |
| `POST` | `/api/admin/events` | JWT | Create and publish a new event |
| `GET` | `/api/admin/events/:id` | JWT | Get event details for editing |
| `PUT` | `/api/admin/events/:id` | JWT | Update event information or status |
| `DELETE` | `/api/admin/events/:id` | JWT | Delete event and all associated registrations |
| `GET` | `/api/admin/events/:id/participants` | JWT | Paginated participant roster with search/filter |
| `GET` | `/api/admin/events/:id/participants/export` | JWT | Download participant list as `.xlsx` file |

---

## 🌐 Production Deployment Guide

### 1. Frontend (Vercel / Netlify)
1. Link your repository.
2. Root directory: `frontend`.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Environment variable: `VITE_API_URL=https://your-backend-domain.com/api`.

### 2. Backend (Render / Railway / DigitalOcean)
1. Root directory: `backend`.
2. Build command: `npm install`.
3. Start command: `npm start`.
4. Environment variables:
   - `PORT=5000`
   - `MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/ieeecs_events?retryWrites=true&w=majority`
   - `JWT_SECRET=<strong-random-secret>`
   - `CLIENT_URL=https://your-frontend-domain.vercel.app`
   - `EMAIL_USER` & `EMAIL_PASSWORD` (for transactional confirmation emails)

---

## 📄 License
This project is licensed under the MIT License — designed for IEEE Computer Society Chapters worldwide.

