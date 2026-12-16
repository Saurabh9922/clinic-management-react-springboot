<h1 align="center">🏥 AI-Powered Clinic Management System</h1>

### Full Stack Healthcare Application • AI-Based Disease Prediction • React • Spring Boot • Docker • CI

A full-stack healthcare web application built using **React.js** and **Java Spring Boot**, integrating Artificial Intelligence for symptom-based disease prediction, doctor recommendations, and online appointment management. The application provides separate interfaces for patients and administrators, with a React frontend communicating with a Spring Boot REST API.

---

<p align="center">

![Java](https://img.shields.io/badge/Java-17-orange?style=for-the-badge&logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.0.5-6DB33F?style=for-the-badge&logo=springboot)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite)
![JPA](https://img.shields.io/badge/Spring_Data_JPA-Hibernate-59666C?style=for-the-badge&logo=hibernate)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?style=for-the-badge&logo=bootstrap)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql)
![Docker](https://img.shields.io/badge/Docker-Containerized-2496ED?style=for-the-badge&logo=docker)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-CI-2088FF?style=for-the-badge&logo=githubactions)
![Maven](https://img.shields.io/badge/Maven-Build-C71A36?style=for-the-badge&logo=apachemaven)

</p>

---

# 💻 GitHub Repository

👉 **https://github.com/Saurabh9922/clinic-management-react-springboot**

---

# 📖 Project Overview

The **AI-Powered Clinic Management System** is a full-stack healthcare web application developed using **React (Vite)** and **Java Spring Boot**. It simplifies clinic operations by integrating **Machine Learning** for symptom-based disease prediction.

Patients can select symptoms to receive a predicted condition, view the recommended doctor specialization, and book appointments by selecting available time slots. Administrators can manage doctors, time slots, appointments, and patient records through a dedicated dashboard.

The React frontend communicates with the Spring Boot **REST API** using **Axios**, with session-based authentication for secure access. The backend handles business logic and manages application data using **Spring Data JPA** and **Hibernate**.

---

# ✨ Key Features

## 👤 Patient Module

- User Registration & Login
- AI-Based Disease Prediction
- Doctor Recommendation
- Doctor & Time Slot Selection
- Online Appointment Booking
- View & Cancel Appointments
- User Profile

---

## 🛠 Admin Module

- Secure Admin Login
- Dashboard Statistics
- Add / Update / Delete Doctors
- Time Slot Management
- View & Cancel Appointments
- Manage Patient Records

---

## 🤖 AI Module

- Symptom-Based Disease Prediction
- Naïve Bayes Algorithm with Laplace Smoothing
- Training Data Loaded from `diseases.csv`
- Doctor Specialization Recommendation
- Integrated with Appointment Booking

---

## 🔐 Security

- Spring Security Integration
- JWT-Based Authentication
- BCrypt Password Hashing
- Role-Based Access Control (PATIENT / ADMIN)
- Self-Registration Limited to PATIENT
- Protected Routes in React
- JWT Token Handling Using Axios Interceptors
- Secure API Endpoint Access

---

# 🛠 Technology Stack

| Category | Technology |
|-----------|------------|
| Programming Languages | Java 17, JavaScript |
| Backend Framework | Spring Boot 4 (REST API) |
| Security | Spring Security, JWT, BCrypt |
| ORM | Hibernate & Spring Data JPA |
| Frontend | React 19, Vite, React Router, Axios |
| Styling | Bootstrap 5, Bootstrap Icons, CSS |
| Machine Learning | Naïve Bayes Algorithm |
| Database | MySQL |
| Build Tools | Maven, npm |
| Containerization | Docker |
| Version Control | Git & GitHub |
| Continuous Integration | GitHub Actions |
---

# 🏗 System Architecture

```text
                 Patient / Admin
                        │
                        ▼
            React + Vite Frontend (5173)
                        │
                        │  Axios + JWT Token
                        ▼
          Spring Boot REST API (8080)
                        │
                        ▼
             Spring Security + JWT
                        │
                        ▼
                   Controllers
                        │
                        ▼
                  Service Layer
                        │
            ┌───────────┴───────────┐
            ▼                       ▼
     Machine Learning        Repository Layer
      (Naïve Bayes)                │
                                   ▼
                             MySQL Database

```

## 📖 Architecture Explanation

### 🖥 Frontend Layer

Built with **React**, **Vite** and **Bootstrap**.

**Responsibilities**

- Pages & Components
- Client-Side Routing using React Router
- Protected Patient and Admin Routes
- Authentication State Management (`AuthContext`)
- API Communication using Axios

---

### 🔐 Security Layer

Implemented using **Spring Security** and **JWT**.

**Responsibilities**

- Authenticate Users Using JWT
- Validate JWT Tokens for Protected API Requests
- Role-Based Authorization (PATIENT / ADMIN)
- Secure API Endpoints
- Password Hashing Using BCrypt

---

### 🎯 Controller Layer

REST controllers receive HTTP requests and return JSON responses.

**Responsibilities**

- Handle API Requests
- Process User Input
- Return JSON Responses and Error Messages

---

### ⚙ Service Layer

Contains the application's business logic.

**Responsibilities**

- Authentication and User Management
- Disease Prediction
- Appointment Booking
- Doctor and Time Slot Management

---

### 🗄 Repository Layer

Communicates with the database using **Spring Data JPA** and **Hibernate**.

**Responsibilities**

- Database Operations
- CRUD Operations
- Data Retrieval and Persistence
  
# 🔄 Project Workflow

```text
       Login / Register
              │
              ▼
     JWT Authentication
              │
              ▼
       Select Symptoms
              │
              ▼
      AI Disease Prediction
        (Naïve Bayes)
              │
              ▼
     Doctor Recommendation
              │
              ▼
         Select Doctor
              │
              ▼
    Choose Date & Time Slot
              │
              ▼
       Book Appointment
              │
              ▼
    View / Cancel Appointment
```

---

# 📂 Project Structure

```text
clinic-management-react-springboot
│
├── backend
│   ├── src/main/java/com/clinic
│   │   ├── config
│   │   ├── controller
│   │   ├── dto
│   │   ├── entity
│   │   ├── repository
│   │   ├── service
│   │   └── ClinicApplication.java
│   │
│   ├── src/main/resources
│   │   ├── application.properties
│   │   └── diseases.csv
│   │
│   ├── Dockerfile
│   └── pom.xml
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── context
│   │   ├── layouts
│   │   ├── pages
│   │   ├── routes
│   │   ├── services
│   │   ├── styles
│   │   └── utils
│   │
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
│
└── README.md
```

---


# 🗄 Database Design

| Table | Columns |
|---|---|
| 👤 `users` | id, username, password (BCrypt), role |
| 👨‍⚕️ `doctor` | id, name, specialization |
| 🕒 `time_slot` | id, doctor_id, start_time, end_time, booked |
| 📅 `appointment` | id, patient_id, doctor_id, timeslot_id, date |
| 🦠 `disease` | id, name, required_specialization |
| 🤒 `symptom` | id, name |

### 🔗 Relationship Summary

| Relationship | Type |
|---|---|
| User → Appointment | One-to-Many |
| Doctor → Appointment | One-to-Many |
| Doctor → TimeSlot | One-to-Many |
| TimeSlot → Appointment | One-to-One |
| Disease ↔ Symptom | Many-to-Many |
---

# 🤖 Disease Prediction Module

```text
Select Symptoms
       ↓
Naïve Bayes Scoring
       ↓
Most Probable Disease
       ↓
Recommended Specialization
       ↓
Book Appointment
```

The model reads its training samples from `backend/src/main/resources/diseases.csv` at startup and scores each disease using log probabilities.

> ⚠ Predictions are for educational purposes only and are not a medical diagnosis.

---

# 🚀 Local Installation

## Prerequisites

| Software | Version |
|----------|----------|
| Java | 17 or above |
| Node.js | 20.19+ or 22.12+ |
| MySQL | 8+ |
| Git | Latest |
| Docker | Latest (Optional) |

---

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/Saurabh9922/clinic-management-react-springboot.git
cd clinic-management-react-springboot
```

---

## 2️⃣ Configure the Database

The backend connects to MySQL and creates `clinic_db` automatically. Set your own credentials:

```bash
export SPRING_DATASOURCE_USERNAME=root
export SPRING_DATASOURCE_PASSWORD=your_password
```

---

## 3️⃣ Run the Backend

```bash
cd backend
./mvnw spring-boot:run          # http://localhost:8080
```

---

## 4️⃣ Run the Frontend

Open a second terminal in the project root.

```bash
cd frontend
cp .env.example .env            # VITE_API_BASE_URL=http://localhost:8080/api
npm install
npm run dev                     # http://localhost:5173
```

---

## 5️⃣ Default Access

| Role | Username | Password |
|---|---|---|
| Admin | `admin` | `admin123` |
| Patient | `patient` | `patient123` |

> ⚠ Demo accounts only. Change them before any real deployment.

---

# ⚙ Configuration

| Variable | Description |
|-----------|-------------|
| SPRING_DATASOURCE_URL | MySQL JDBC URL |
| SPRING_DATASOURCE_USERNAME | Database username |
| SPRING_DATASOURCE_PASSWORD | Database password |
| SERVER_PORT | Backend port (default 8080) |
| APP_CORS_ALLOWED_ORIGINS | Allowed frontend origins |
| VITE_API_BASE_URL | API URL used by the frontend |

---

# 🐳 Docker

## Build the Backend Image

```bash
docker build -t clinic-backend ./backend
```

## Run the Backend Container

```bash
docker run -p 8080:8080 \
  -e SPRING_DATASOURCE_URL="jdbc:mysql://host.docker.internal:3306/clinic_db" \
  -e SPRING_DATASOURCE_USERNAME=root \
  -e SPRING_DATASOURCE_PASSWORD=your_password \
  clinic-backend
```

> On Linux, also add `--add-host=host.docker.internal:host-gateway`.

---

# 📈 Future Improvements

- 🗓 Per-date slot booking
- 📱 Mobile Application
- 💳 Online Payments
- 📹 Video Consultation
- 🔔 Email & SMS Notifications
- 🔐 OAuth2 / JWT Authentication
- ☁ Cloud Deployment
- 📊 Analytics Dashboard

---

# 🤝 Contributing

1. Fork this repository
2. Create a branch: `git checkout -b feature/YourFeature`
3. Commit your changes: `git commit -m "Add new feature"`
4. Push the branch: `git push origin feature/YourFeature`
5. Open a Pull Request

---

# 👨‍💻 Author

**Saurabh Mapari**

M.Tech Computer Engineering  
Pune Institute of Computer Technology (PICT)

### Connect with Me

- 💼 LinkedIn: https://linkedin.com/in/saurabhmapari
- 📧 Email: saurabhmapari9922@gmail.com
- 🐙 GitHub: https://github.com/Saurabh9922

---

## ⭐ Support the Project

⭐ Star this repository • 🍴 Fork it • 📢 Share it • 🤝 Contribute

---

<p align="center">

Made with ❤️ by **Saurabh Mapari**

</p>
