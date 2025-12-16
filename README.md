# Task Manager API (Node.js + Express + MongoDB)

A small backend application to consolidate course skills: **modularization**, **MongoDB database interaction**, **Joi validation**, **JWT authentication**, and **role-based access control (RBAC)**.

## Theme
**Task Manager** — manage tasks with due dates and completion status.

---

## Features
- ✅ CRUD for tasks (Create, Read, Update, Delete)
- ✅ MongoDB Atlas (Mongoose)
- ✅ Validation (Joi)
- ✅ Authentication (JWT)
- ✅ Password hashing (bcrypt)
- ✅ RBAC (admin vs regular user)
  - Authenticated users: `GET /tasks`, `GET /tasks/:id`
  - Admin-only: `POST /tasks`, `PUT /tasks/:id`, `DELETE /tasks/:id`
- ✅ Filtering / Search / Pagination

---

## Tech Stack
- Node.js (ES Modules)
- Express
- MongoDB Atlas + Mongoose
- Joi
- JWT (jsonwebtoken)
- bcryptjs
- nodemon

---

## Run the server
npm run dev


--Server runs at:

http://localhost:4000

--Health endpoint:

GET http://localhost:4000/



