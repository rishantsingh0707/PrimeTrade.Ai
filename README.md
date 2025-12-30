PrimeTrade.ai – Full Stack Assignment
📌 Project Overview

This project is a full-stack web application built as part of an internship assignment.
It demonstrates secure authentication, role-based access control, CRUD operations, and a basic frontend UI connected to backend APIs.

The backend is the primary focus, with a supportive frontend for demonstration.

🛠️ Tech Stack
Backend

Node.js

Express.js

MongoDB + Mongoose

JWT (Authentication)

bcrypt (Password hashing)

express-validator (Request validation)

CORS

Postman (API documentation)

Frontend

React.js (Vite)

Tailwind CSS

DaisyUI

Zustand (state management)

Axios

react-hot-toast (notifications)

✨ Features
Authentication & Authorization

User registration with password hashing

User login with JWT authentication

Protected routes using JWT

Role-based access (user / admin)

Task Management (CRUD)

Create tasks

Read tasks (user sees own tasks, admin sees all)

Update tasks

Delete tasks

Ownership and admin override checks

Frontend

Register & Login UI

Protected dashboard

Task CRUD UI

Success & error notifications

JWT stored and reused securely

API Documentation

Postman collection with:

Authentication APIs

Task CRUD APIs

Environment variables

Auto token handling

📂 Project Structure
Backend
backend/
├── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── validation/
│   ├── utils/
│   ├── app.js
│   └── server.js
├── package.json
└── README.md

Frontend
frontend/
├── src/
│   ├── pages/
│   ├── store/
│   ├── lib/
│   ├── css/
│   ├── App.jsx
│   └── main.jsx
├── package.json

⚙️ Environment Variables

Create a .env file in the backend root:

PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<db_name>
JWT_SECRET=your_jwt_secret
NODE_ENV=development
CLIENT_URL=http://localhost:5173

🚀 Getting Started
Backend Setup
cd backend
npm install
npm run dev


Server will run on:

http://localhost:5000

Frontend Setup
cd frontend
npm install
npm run dev


Frontend will run on:

http://localhost:5173

🔐 API Endpoints (v1)
Auth

POST /api/v1/auth/register

POST /api/v1/auth/login

Tasks (Protected)

POST /api/v1/tasks

GET /api/v1/tasks

GET /api/v1/tasks/:id

PUT /api/v1/tasks/:id

DELETE /api/v1/tasks/:id

All protected routes require:

Authorization: Bearer <JWT_TOKEN>

📑 API Documentation

A Postman collection is provided

Includes authentication and task CRUD APIs

Uses environment variables for base URL and token

Can be imported or shared via Postman

📈 Scalability Considerations

If this application were to scale:

Microservices: Authentication and task services can be separated

Caching: Use Redis to cache frequently accessed data

Load Balancing: Deploy behind a load balancer (NGINX / cloud LB)

Database Scaling: Use MongoDB replication and sharding

JWT Optimization: Use refresh tokens for long-lived sessions

✅ Deliverables Status
Requirement	Status
Backend APIs	✅
JWT Authentication	✅
Role-based access	✅
CRUD functionality	✅
Frontend UI	✅
API Documentation	✅
Scalability Note	✅
👤 Author

Rishant Singh

📌 Notes

This project was built to demonstrate backend fundamentals, clean architecture, and real-world authentication patterns.