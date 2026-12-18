# 🛒 E-Commerce Platform

A full-stack e-commerce application with a customer-facing storefront, an admin dashboard for managing products and orders, and a RESTful backend API.


## 📑 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Reference](#-api-reference)
- [Scripts](#-scripts)

---

## 🌟 Overview

This project is split into three independent applications:

| App | Description | Default URL |
|-----|-------------|-------------|
| **Frontend** | Customer storefront: browse, search, cart, checkout | `http://localhost:5173` |
| **Admin** | Dashboard to add products, manage listings and orders | `http://localhost:5174` |
| **Backend** | REST API, authentication, database and media handling | `http://localhost:8080` |

---

## ✨ Features

### 🛍️ Storefront (Frontend)
- Home page with hero banner, latest collection and best sellers
- Product collections with browsing and related-product suggestions
- Shopping cart with live cart totals
- User registration and login
- About, Contact, store policy and newsletter sections
- Loading states and reusable UI components

### 🧑‍💼 Admin Dashboard
- Secure admin login
- Add new products with image upload
- View and manage the product list
- View and manage customer orders
- Dashboard home overview

### ⚙️ Backend API
- JWT-based authentication using HTTP cookies
- Role-based access control (user vs. admin middleware)
- Product, cart, order and user management
- Image upload via Multer and Cloudinary
- MongoDB data persistence with Mongoose models
- CORS configured for the frontend and admin apps

---

## 🧰 Tech Stack

**Frontend / Admin**
- React (Vite)
- React Context API for state management
- CSS / Tailwind CSS
- ESLint

**Backend**
- Node.js and Express
- MongoDB with Mongoose
- JSON Web Tokens (JWT) and cookie-parser
- Multer and Cloudinary (media uploads)
- dotenv, cors

---

## 📁 Project Structure

```
Ecommerce/
├── Admin/                      # Admin dashboard (React + Vite)
│   └── src/
│       ├── component/          # Nav, Sidebar, Loading
│       ├── context/            # AdminContext, AuthContext
│       ├── pages/              # Home, Add, Lists, Orders, Login
│       ├── App.jsx
│       └── main.jsx
│
├── Backend/                    # Express REST API
│   ├── config/                 # db.js, cloudinary.js, jwt.js
│   ├── controller/             # auth, user, product, cart, order logic
│   ├── middleware/             # isAuth, adminAuth, multer
│   ├── model/                  # userModel, productModel, orderModel
│   ├── route/                  # authroutes, userroutes, productroutes,
│   │                           # cartroutes, orderroutes
│   ├── public/
│   └── server.js               # App entry point
│
└── Frontend/                   # Customer storefront (React + Vite)
    └── src/
        ├── component/          # Hero, Card, Nav, Footer, CartTotal, ...
        ├── context/            # AuthContext, ShopContext, UserContext
        ├── pages/              # About, Cart, Collections, Contact, ...
        └── App.jsx
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/) (local or Atlas)
- A [Cloudinary](https://cloudinary.com/) account for image storage

### 1. Clone the repository

```bash
git clone https://github.com/Deepak-verma70/MERN-Ecommerce-wedsite.git
cd Ecommerce
```

### 2. Set up the Backend

```bash
cd Backend
npm install
# create a .env file (see Environment Variables below)
npm run dev
```

### 3. Set up the Frontend

```bash
cd Frontend
npm install
npm run dev
```

### 4. Set up the Admin panel

```bash
cd Admin
npm install
npm run dev
```

> Run all three apps at the same time in separate terminals.

---

## 🔐 Environment Variables

Create a `.env` file inside the `Backend/` folder. Adjust the names to match your code.

```env
PORT=8080
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password
```

If the Frontend or Admin needs an API URL, add a `.env` file in each folder:

```env
VITE_API_URL=http://localhost:8080
```

> ⚠️ Never commit `.env` files. They are already covered by `.gitignore`.

---

## 📡 API Reference

Base URL: `http://localhost:8080/api`

| Route Prefix | Purpose |
|--------------|---------|
| `/auth` | Register, login, logout, admin login |
| `/user` | User profile and account data |
| `/product` | Add, list, update and remove products |
| `/cart` | Add to cart, update and fetch cart items |
| `/order` | Place and manage orders |

> Protected routes require a valid JWT cookie. Admin routes additionally pass through the `adminAuth` middleware.

---

## 📜 Scripts

Run these inside each app folder (`Frontend`, `Admin`, `Backend`):

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build (Frontend/Admin) |
| `npm run preview` | Preview the production build (Frontend/Admin) |
| `npm run lint` | Run ESLint |
| `npm start` | Start the backend in production |


## 👤 Author

**Deepak Verma**
- GitHub: https://github.com/Deepak-verma70/MERN-Ecommerce-wedsite

⭐ If you found this project useful, please give it a star!
