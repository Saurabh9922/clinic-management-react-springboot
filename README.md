# AI-Powered Clinic Management System — React + Spring Boot

Your original Spring Boot + Thymeleaf app, converted to a **React (Vite) frontend** and a **Spring Boot REST API**. Business logic (services, repositories, entities, Naive Bayes prediction, slot generation) is unchanged; Thymeleaf views were replaced by JSON endpoints.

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
**1. PostgreSQL** – create a database (`clinic_db`) or use your Neon URL. Existing tables/records are reused (`ddl-auto=update`).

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

## Default access (from your existing `DataInitializer`)
| Role | Username | Password |
|---|---|---|
| Admin | `admin` | `admin123` |
| Patient | `patient` | `patient123` |

Seeded only if those users don't exist. Change these before any real deployment.

## Page mapping
| Thymeleaf template | React page |
|---|---|
| login / register | `pages/Login`, `pages/Register` |
| dashboard | `pages/Dashboard` |
| predict / result | `pages/Predict`, `pages/PredictResult` |
| select-doctor / select-slot | `pages/SelectDoctor`, `pages/SelectSlot` |
| appointments | `pages/Appointments` |
| admin-dashboard / add-doctor / view-doctors | `pages/admin/AdminDashboard`, `DoctorForm`, `ViewDoctors` |

**UI refresh (on request):** a shared top navigation bar on every logged-in page, softer cards and shadows, cleaner tables, rounded controls and the Inter font (`frontend/src/styles/polish.css` — delete that import in `main.jsx` to get the original look back). Original layout, colours and icons are kept.

Each page's CSS was copied from its template's `<style>` block into `frontend/src/styles/` (scoped per page). Icons are the same Bootstrap Icons.

## Intentional changes — please review
1. **Passwords are now BCrypt-hashed.** Your DB had plain-text passwords. Existing accounts still log in and are upgraded to BCrypt on their next successful login. (Only `spring-security-crypto` was added, not full Spring Security.)
2. **Self-registration is PATIENT only.** The old form let anyone register as ADMIN; the server now ignores any role from the client. The "Register As" box shows Patient only.
3. **Features that did not exist in the original code but were in your list were added** (same styling): cancel appointment, patient profile (click your name in the navbar), edit doctor, admin time-slot management, admin "All Appointments", admin "Patient Records", extra dashboard statistics.
4. Deleting a doctor who has appointments now returns a clear message (409) instead of a database error.
5. Booking validates that the date is not in the past and the slot belongs to the doctor.
6. Thymeleaf dependency, templates and `PageController` were removed (replaced by React).

## Known limitation (unchanged from the original)
A time slot has a single `booked` flag, not a per-date one, so once booked it is unavailable on every date until the appointment is cancelled.
