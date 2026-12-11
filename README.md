# Student Management System

A full-stack Student Management System designed to simplify student record management through a clean, modern and user-friendly interface.

Built using React.js, Node.js, Express.js and PostgreSQL, the application provides essential student management operations with persistent database storage.

## Overview

The Student Management System allows users to manage student information efficiently through a centralized web application.

It supports creating, viewing, updating and deleting student records, along with searching and filtering student information.

## Features

- **Dashboard:** Overview of student records and statistics.
- **Student Registration:** Register new students with personal, academic and contact information.
- **Student Directory:** View and manage registered students.
- **CRUD Operations:** Create, Read, Update and Delete student records.
- **Search:** Find students using available search functionality.
- **Filtering:** Filter student records using available criteria.
- **Data Persistence:** Store student information in PostgreSQL.
- **Form Validation:** Validate student information before submission.
- **REST API:** Backend API for communication between frontend and database.

## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- REST API

### Database
- PostgreSQL 17
- pg (Node.js PostgreSQL client)

### Development Tools
- Visual Studio Code
- pgAdmin 4
- Git
- GitHub
- PowerShell

## Application Architecture

```text
              React.js
              Frontend
                  |
                  |
               REST API
                  |
                  |
           Node.js + Express
               Backend
                  |
                  |
              PostgreSQL
               Database
```

## Project Structure

```text
student/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── server.js
│   ├── db.js
│   ├── studentRoutes.js
│   ├── studentController.js
│   ├── .env
│   └── package.json
│
├── database/
│   └── schema.sql
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- PostgreSQL 17
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/gopika-it/student_management_system.git
```

Navigate into the project:

```bash
cd student_management_system
```

### 2. Database Setup

Create a PostgreSQL database named:

```sql
CREATE DATABASE student_management;
```

Execute the database schema:

```bash
psql -U postgres -d student_management -f database/schema.sql
```

### 3. Backend Setup

Navigate to the backend:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend folder:

```env
PGHOST=localhost
PGPORT=5432
PGDATABASE=student_management
PGUSER=postgres
PGPASSWORD=your_password
```

Start the backend development server:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

### 4. Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API and database health |
| POST | `/api/students` | Register a student |
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve a student by ID |
| PUT | `/api/students/:id` | Update student details |
| DELETE | `/api/students/:id` | Delete a student |

## Database

The application uses PostgreSQL for persistent student record storage.

Database name:

`student_management`

Table:

`students`

Student information includes personal, academic and contact details.

## Environment Variables

Database credentials and other configuration values should be stored in environment variables.

**Important:** Never commit `.env` files, database passwords or sensitive credentials to GitHub.

## Future Enhancements

- Advanced student analytics.
- Role-based authentication.
- Student profile management.
- Export student records.
- Improved reporting functionality.

## Author

**Gopika S**

B.Tech Information Technology

GitHub: [@gopika-it](https://github.com/gopika-it)

---

*Developed as a full-stack application to demonstrate frontend development, backend API integration and relational database management.*
