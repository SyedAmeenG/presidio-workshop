# Project Implementation & Roadmap Instructions

This document provides complete instructions and architecture details for the **EduSphere / Lumina Learn Platform**, a modern, minimalist light-themed landing page with JWT authentication, MongoDB Atlas integration, and protected Courses/Workshops views.

---

## 1. Requirements Overview

- **Design System**:
  - Theme: Simple, minimalist, light theme, elegant aesthetics.
  - **STRICT RULE**: **No CSS gradients allowed**. Use solid, high-contrast, clean neutral slate palette (`#fcfcfc`, `#f8fafc`, `#0f172a`, `#e2e8f0`).
- **Navigation & Access Control**:
  - Navbar contains: Logo, **Courses** button, **Workshops** button, and **Login / Sign Up** button.
  - If an unauthenticated user clicks **Courses** or **Workshops**, open the Auth modal automatically with a clear prompt requesting them to log in or sign up.
- **Toggleable Auth Page/Modal**:
  - Single integrated toggle component (no separate HTML pages).
  - **Login Mode**: Fields for `Username` and `Password`.
  - **Sign Up Mode**: Fields for `Name`, `Username`, `Email ID`, and `Password`.
- **Backend Architecture**:
  - Node.js + Express.js
  - JWT Tokens (`jsonwebtoken`) for session authentication.
  - Password hashing with `bcryptjs`.
  - Database: MongoDB Atlas storing registered users using `MONGODB_URI`.

---

## 2. Technology Stack & Database Schema

### Backend Stack
- Node.js & Express.js
- `mongoose` for MongoDB Atlas object modeling
- `jsonwebtoken` for auth token signing & verification
- `bcryptjs` for salt hashing user passwords
- `cors` & `dotenv` for environment management

### User Schema (`backend/models/User.js`)
```javascript
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  username: { type: String, required: true, unique: true, trim: true, lowercase: true },
  email: { type: String, required: true, unique: true, trim: true, lowercase: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});
```

---

## 3. Backend API Specifications

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/signup` | Public | Registers a new user (`name`, `username`, `email`, `password`). Hashes password, saves to DB, returns JWT token & user payload. |
| `POST` | `/api/auth/login` | Public | Authenticates user (`username`, `password`). Compares hash, returns JWT token & user payload. |
| `GET` | `/api/auth/me` | Protected | Validates JWT header (`Authorization: Bearer <token>`) and returns logged-in user profile. |
| `GET` | `/api/courses` | Public/Protected | Returns list of available learning courses. |
| `GET` | `/api/workshops` | Public/Protected | Returns schedule of interactive workshops. |

---

## 4. Frontend Component Structure

- **`Navbar`**: Displays brand, navigation items (Home, Courses, Workshops), user greeting, and Sign In / Logout button.
- **`Hero`**: Clean welcome section with call-to-action buttons.
- **`AuthModal`**: Single modal supporting instant toggling between Login and Sign Up views with inline validation.
- **`CoursesView`**: Detailed course cards with topics, difficulty, duration, and enrollment triggers.
- **`WorkshopsView`**: Upcoming live workshop schedules, seat indicators, and reservation triggers.
- **`Footer`**: Clean minimalist footer.

---

## 5. Development Setup & Execution Steps

1. **Backend Configuration**:
   ```bash
   cd backend
   npm install express mongoose jsonwebtoken bcryptjs cors dotenv
   node server.js
   ```
2. **Frontend Configuration**:
   ```bash
   cd frontend
   npm install lucide-react
   npm start
   ```
