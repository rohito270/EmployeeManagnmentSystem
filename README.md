# EmployeeManagnmentSystem


Full-stack Employee Management System implementing a 3-tier backend architecture with **Java 21+ / Spring Boot 4.1.3**, **Spring Data JPA (Hibernate)**, and **MySQL**, paired with a **React.js (Vite)** frontend.

## Architecture (3-Tier)

- **Presentation Layer (API):** `controller/EmployeeController.java` — HTTP request/response handling, CORS, validation entry points.
- **Business Logic Layer (BLL):** `service/EmployeeService.java`, `service/EmployeeServiceImpl.java`, `dto/*`, `exception/GlobalExceptionHandler.java` — business rules, DTO mapping, status transitions, error handling.
- **Data Access Object (DAO):** `repository/EmployeeRepository.java`, `entity/Employee.java` — Hibernate/JPA persistence and queries against MySQL.
- **Frontend:** `frontend/` (React + Vite + ESLint) — Dashboard, registration/edit form, search, status toggle, confirmation delete.

text
React.js (Vite) UI --> Presentation (Controller)-->  Business Logic (Service) --> Data Access Object (Repository/JPA) ──▶ MySQL


## Technology Stack

| Layer | Technology |
| --- | --- |
| Backend | Java 21+, Spring Boot 4.1.3, Spring Web, Validation, Maven |
| ORM / Data Access | Spring Data JPA, Hibernate |
| Database | MySQL (`employee_management`) |
| Frontend | React.js, Vite, ESLint |
| API Testing | Swagger |
| Version Control | Git, GitHub |

## Database Schema (`Employees` / JPA Entity)

- `id` / `employeeId` (Primary Key, Auto Increment)
- `employeeCode` (String, Required, Unique)
- `firstName` (String, Required)
- `lastName` (String, Required)
- `email` (String, Required, Unique)
- `mobileNumber` (String, Required, 10 digits)
- `gender` (String, Required)
- `dateOfBirth` (Date, Required)
- `department` (String, Required — dropdown values)
- `designation` (String, Required — dropdown values)
- `salary` (Decimal, > 0)
- `joiningDate` (Date, Required)
- `address` (String, Optional)
- `isActive` (Boolean, Default `true`)
- `createdDate` (DateTime, Auto-generated)
- `updatedDate` (DateTime, Nullable / updated on edit)

## REST API Endpoints

| Method | Endpoint | Description |

| `POST` | `/api/employees` | Create employee |
| `GET` | `/api/employees` | Get all employees |
| `GET` | `/api/employees/{id}` | Get employee by ID |
| `PUT` | `/api/employees/{id}` | Update employee |
| `DELETE` | `/api/employees/{id}` | Delete employee |
| `GET` | `/api/employees/search?keyword=` | Search employees by name or email |
| `PATCH` | `/api/employees/{id}/status` | Activate or deactivate employee |

## Setup & Run Instructions

### 1. Database
Create the database in MySQL:
sql
CREATE DATABASE IF NOT EXISTS employee_management;

Update DB credentials in `src/main/resources/application.properties`.

### 2. Backend (Spring Boot)
Run `EmployeeApplication` from STS/Eclipse (or via Maven):
bash
./mvnw spring-boot:run

Runs on `http://localhost:2809`.

### 3. Frontend (React + Vite)
bash
cd frontend
npm install
npm run dev

Runs on `http://localhost:5173/`.
