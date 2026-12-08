🛍️ SNITCH — Full Stack Fashion E-Commerce Platform

A full-stack fashion e-commerce application inspired by the SNITCH clothing brand, built to deliver a modern, secure, and seamless online shopping experience.

SNITCH aims to replicate the core functionality of a real-world clothing e-commerce platform while focusing on scalable backend architecture, secure authentication, efficient data handling, and modern frontend development.

---

## 📌 Project Overview

SNITCH is a full-stack web application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

The application focuses on creating an integrated shopping platform where users can explore fashion products and interact with various e-commerce functionalities.

The project emphasizes practical implementation of backend engineering concepts, including RESTful APIs, authentication, authorization, database relationships, middleware, and secure session management.

It is designed with scalability and maintainability in mind, following a modular code structure and separation of concerns.

## 🚀 Key Features

### 🔐 Authentication & Authorization

- User registration and login functionality.
- Secure password hashing using bcrypt.
- JWT-based authentication system.
- Short-lived access tokens.
- Refresh token mechanism for session renewal.
- HTTP-only cookies for refresh token storage.
- Authentication middleware for protected routes.
- Role-based authorization architecture.

### 🛒 E-Commerce Functionality

- Fashion product catalog.
- Product categorization.
- Individual product details.
- Product search and filtering.
- Shopping cart management.
- Order placement and management.
- User-specific shopping experience.

### ⚙️ Backend Architecture

- RESTful API development using Express.js.
- Modular MVC-inspired architecture.
- MongoDB database integration using Mongoose.
- Centralized configuration management.
- Reusable authentication middleware.
- Structured error handling.
- Secure API request handling.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| Tailwind CSS | UI styling |
| Axios | API communication |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | Database modeling |
| JWT | Authentication |
| bcrypt | Password hashing |

---

## 🏗️ Project Architecture

The application follows a modular full-stack architecture, separating frontend responsibilities from backend business logic.

### Frontend
- Responsible for user interaction and application presentation.
- Communicates with backend APIs.
- Handles application state and user input.
- Displays product and user-related information.

### Backend
- Handles incoming API requests.
- Implements authentication and authorization.
- Processes business logic.
- Communicates with MongoDB.
- Returns structured API responses.

### Database
- Stores user information.
- Maintains product records.
- Manages shopping cart and order data.
- Uses Mongoose schemas for structured data modeling.

---

## 📂 Project Structure

```text
SNITCH/
│
├── Front-End/
│   └── client/
│       ├── public/
│       ├── src/
│       │   ├── assets/
│       │   ├── components/
│       │   ├── pages/
│       │   ├── config/
│       │   ├── hooks/
│       │   ├── context/
│       │   └── App.jsx
│       │
│       └── package.json
│
├── Back-End/
│   └── Snitch/
│       └── server/
│           ├── src/
│           │   ├── config/
│           │   ├── controllers/
│           │   ├── middleware/
│           │   ├── models/
│           │   ├── routes/
│           │   ├── utils/
│           │   └── server.js
│           │
│           └── package.json
│
└── README.md
```

*Note: The directory structure is illustrative. Update it to match the actual repository.*

---

## 🔑 Authentication Workflow

SNITCH uses a token-based authentication mechanism designed to maintain secure user sessions.

**1. User Registration**
- User submits registration details.
- Password is hashed using bcrypt.
- User information is stored in MongoDB.

**2. User Login**
- Submitted credentials are validated.
- Password is compared against the stored hash.
- Access and refresh tokens are generated after successful authentication.

**3. Access Token**
- A short-lived JWT is generated.
- The token is used to authenticate protected API requests.
- Authentication middleware verifies the token before granting access.

**4. Refresh Token**
- A refresh token is maintained using an HTTP-only cookie.
- When the access token expires, the refresh mechanism can generate a new access token.
- This allows users to maintain their sessions without repeatedly logging in.

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/pj7389780-source/Snitch_Backend
cd SNITCH
```

### 2. Install Backend Dependencies

```bash
cd Back-End/Snitch/server
npm install
```

### 3. Start the Backend Server

```bash
npm run dev
```

### 4. Install Frontend Dependencies

Open another terminal:

```bash
cd Front-End/client
npm install
```

### 5. Start the Frontend

```bash
npm run dev
```

---

## 🧠 Engineering Concepts Practiced

Through this project, the following concepts are explored:

- Full-stack application development.
- REST API design and implementation.
- JWT authentication and token lifecycle management.
- Secure password storage.
- HTTP-only cookie handling.
- Middleware-based request processing.
- MongoDB schema design.
- Separation of concerns.
- Modular backend architecture.
- Frontend and backend integration.
- Error handling and API response management.

---

## 🗺️ Future Improvements

The project is intended to evolve into a more complete e-commerce platform.

- [ ] Complete product management system.
- [ ] Advanced product search and filtering.
- [ ] Shopping cart and wishlist.
- [ ] Order processing and tracking.
- [ ] Google OAuth authentication.
- [ ] Admin dashboard.
- [ ] Inventory management.
- [ ] Payment gateway integration.
- [ ] Image upload and optimization.
- [ ] Responsive UI improvements.
- [ ] Production deployment and performance optimization.

---

## 🎯 Project Goals

The primary goal of SNITCH is to understand how real-world e-commerce applications are designed, developed, and maintained.

It provides practical experience in:

- Building scalable backend systems.
- Implementing secure authentication workflows.
- Designing maintainable application architecture.
- Integrating frontend interfaces with backend services.
- Understanding real-world database operations.

---

## 👨‍💻 Developer

**Paras Jain**

B.Tech — Computer Science Engineering

Interested in Full Stack Development, Backend Engineering, and Generative AI.

---

**SNITCH — Building a modern fashion shopping experience, one feature at a time.**
