# AI-Powered Clinic Management System — React + Spring Boot

A clinic management app with a **React (Vite) frontend** and a **Spring Boot REST API**. Patients can predict a likely condition from symptoms (Naive Bayes), pick a doctor and book a time slot. Admins manage doctors, slots, appointments and patient records.

## Architecture
```
React (5173) ──Axios, JSESSIONID cookie──▶ Spring Boot REST API (8080) ──JPA/Hibernate──▶ PostgreSQL
```
```
backend/   Spring Boot 4, Java 17 — controller (REST) · service · repository · entity · dto · config
frontend/  React 19 + Vite — pages · components · layouts · context · routes · services · styles
docs/API.md  full endpoint reference
docker-compose.yml  optional Postgres + backend + frontend
```
**Technologies:** Java 17, Spring Boot 4, Spring Data JPA/Hibernate, PostgreSQL, Maven, React, Vite, Axios, React Router, Bootstrap 5 + Bootstrap Icons.

## Run locally
**1. PostgreSQL** – create a database (`clinic_db`) or use your Neon URL. Tables are created/updated automatically (`ddl-auto=update`).

**2. Backend** (needs Java 17)
```bash
cd backend
export DB_URL=jdbc:postgresql://localhost:5432/clinic_db   # see backend/.env.example
export DB_USERNAME=postgres DB_PASSWORD=postgres
./mvnw spring-boot:run          # http://localhost:8080
```
**3. Frontend** (needs Node 20+)
```bash
cd frontend
cp .env.example .env            # VITE_API_BASE_URL=http://localhost:8080/api
npm install
npm run dev                     # http://localhost:5173
```
**Docker (optional):** `docker compose up --build` → app on http://localhost:3000 (nginx proxies `/api` to the backend).

## How React talks to Spring Boot
- One Axios instance (`frontend/src/services/api.js`) with `baseURL = VITE_API_BASE_URL` and `withCredentials: true`.
- Login creates a server session; the browser keeps the `JSESSIONID` cookie. On reload the app calls `GET /api/auth/me` to restore the user (`AuthContext`).
- `SessionInterceptor` protects `/api/**`: 401 when logged out, 403 for non-admins on `/api/admin/**`. React `ProtectedRoute` mirrors this in the UI (patient routes vs. admin routes).
- CORS allows the origins in `CORS_ALLOWED_ORIGINS` with credentials. For a cross-domain deployment set `SESSION_COOKIE_SAMESITE=None` and `SESSION_COOKIE_SECURE=true` (HTTPS).

## Default access
| Role | Username | Password |
|---|---|---|
| Admin | `admin` | `admin123` |
| Patient | `patient` | `patient123` |

Seeded only if those users don't exist. Change these before any real deployment.

## Pages
| Feature | React page |
|---|---|
| Login / Register | `pages/Login`, `pages/Register` |
| Dashboard | `pages/Dashboard` |
| Symptom prediction / result | `pages/Predict`, `pages/PredictResult` |
| Select doctor / select slot | `pages/SelectDoctor`, `pages/SelectSlot` |
| Appointments (view, cancel) | `pages/Appointments` |
| Admin dashboard / add doctor / view doctors | `pages/admin/AdminDashboard`, `DoctorForm`, `ViewDoctors` |

**UI:** a shared top navigation bar on every logged-in page, soft cards and shadows, clean tables, rounded controls and the Inter font (`frontend/src/styles/polish.css`). Each page's styles live in `frontend/src/styles/` (scoped per page) and icons come from Bootstrap Icons.

## Features
- **Patient:** register/login, dashboard, AI symptom prediction, doctor and slot selection, appointment booking and cancellation, profile (click your name in the navbar).
- **Admin:** dashboard statistics, add/edit/delete doctors, time-slot management, all appointments, patient records.

## Security & behaviour notes
1. **Passwords are BCrypt-hashed.** Older plain-text accounts still log in and are upgraded to BCrypt on their next successful login. (Only `spring-security-crypto` is used, not full Spring Security.)
2. **Self-registration is PATIENT only.** The server ignores any role sent by the client.
3. Deleting a doctor who has appointments returns a clear message (409) instead of a database error.
4. Booking validates that the date is not in the past and the slot belongs to the doctor.

## Known limitation
A time slot has a single `booked` flag, not a per-date one, so once booked it is unavailable on every date until the appointment is cancelled.

Repo: [https://github.com/Saurabh9922/clinic-management-react-springboot](https://github.com/Saurabh9922/clinic-management-react-springboot)
