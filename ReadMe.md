# E-Commerce Web App

A full-stack E-Commerce web application built with **React** (frontend), **Node.js + Express** (backend), and **MongoDB** (database). Users can browse products, add them to the cart, register/login, and place orders.

---

## Features

- User authentication: register, login, logout
- Browse products by category (Electronics, etc.)
- Add items to cart and update quantity
- View cart with total price
- Checkout and order placement
- Order history view
- Responsive design for desktop and mobile
- User profile with name and email

---

## Tech Stack

- **Frontend:** React, React Router, CSS  
- **Backend:** Node.js, Express  
- **Database:** MongoDB  
- **API:** Axios for HTTP requests  

---

## Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/ecommerce-app.git
   cd ecommerce-app

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Install frontend dependencies:
```bash
   cd ../frontend
   npm install
```

4. Configure environment variables:

Create a .env file in the backend folder:

```bash
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Running the App
Start backend server:
```bash
cd backend
npm start
```
Start frontend server:
```bash
cd frontend
npm start
```
The app will be available at http://localhost:3000.



## Folder Structure
ecommerce-app/
│
├─ backend/          # Node.js + Express backend
│   ├─ models/       # MongoDB models
│   ├─ routes/       # API routes
│   └─ server.js      # Main server file
│
├─ frontend/         # React frontend
│   ├─ components/   # Reusable components (ProductCard, CartItem, Navbar)
│   ├─ pages/        # App pages (Home, Cart, Checkout, Orders, Login, Register)
│   ├─ styles/       # CSS files
│   └─ App.jsx
│
└─ README.md



## Usage
- Browse products on the home page.
- Add products to your cart.
- Go to the cart page to update quantities or remove items.
- Proceed to checkout to place your order.
- View order history under the Orders page.
- Login or register to track your orders and manage cart.

