# Full-Stack User Authentication System

A complete user authentication system built with React and Spring Boot.

## Features

- User Registration
- User Login with session management (localStorage)
- Home page for authenticated users
- User Profile page with complete user details
- Logout functionality
- Protected routes
- Clean and responsive UI

## Technology Stack

### Backend
- Java 25
- Spring Boot 3.x
- Spring Data JPA
- MySQL Database
- Maven

### Frontend
- React 18
- React Router DOM v6
- Axios
- CSS3

## Project Structure

```
.
├── backend/        # Spring Boot REST API
└── frontend/       # React application
```

## Prerequisites

- Java 25
- Maven 3.x
- Node.js 18+ and npm
- MySQL Server

## Setup Instructions

### 1. MySQL Database Setup

Create the database:
```sql
CREATE DATABASE fullstack_auth_db;
```

### 2. Backend Setup

```bash
cd backend
# Update application.properties with your MySQL credentials if needed
mvn clean install
mvn spring-boot:run
```

Backend will run on: http://localhost:8080

### 3. Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend will run on: http://localhost:3000

## Usage

1. Navigate to http://localhost:3000
2. Register a new user account
3. Login with your credentials
4. Access Home and Profile pages
5. Logout when done

## API Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/users/{username}` - Get user profile

## Notes

This is an educational project demonstrating full-stack development concepts. For production use:
- Implement password encryption (BCrypt)
- Use JWT tokens instead of localStorage
- Add proper error handling and validation
- Implement HTTPS
- Add rate limiting and security headers
