# PrimeTrade Frontend Developer Assignment

A full-stack scalable web application built with **React + TailwindCSS** (Frontend) and **Node.js + Express + MongoDB** (Backend).  
Includes secure authentication using **JWT**, protected dashboard routes, profile management, and CRUD operations on a sample entity (**Tasks**) with search + filter support.

---

## Features Implemented

### Authentication & Security
- User Registration & Login
- JWT-based authentication
- Password hashing using bcrypt
- Protected routes (Dashboard only accessible when logged in)
- JWT middleware validation for protected APIs

## #Dashboard
- Displays user profile information
- Update profile name
- CRUD operations on Tasks
- Task search and status filter (pending/completed)
- Logout flow

### UI/UX
- Fully responsive UI
- Black/white futuristic glassmorphism design
- Smooth hover effects + subtle animations
- Clean modular component structure

---

## Tech Stack

### Frontend
- React.js
- TailwindCSS
- React Router DOM
- Axios

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- bcrypt (password hashing)
- JWT (authentication)

---

## Project Structure

```bash
primeTradeAssgn/
  frontend/
    src/
      api/
      components/
      context/
      pages/
      routes/
  backend/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
    index.js
