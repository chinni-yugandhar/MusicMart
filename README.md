# MusicMart - Premium Musical Instruments Store

MusicMart is a professional, responsive, and production-ready React.js e-commerce application built using Vite, Bootstrap 5, and the React Context API.

## Features

### Customer Module
- **Home**: Banner carousel, top category grid, featured instruments, service trust badges.
- **Shop**: Real-time filters (category, brand, price slider), sorting options (price low-high, high-low, top-rated), pagination, search field.
- **Product Details**: Complete specifications, related instruments carousel, reviews section, and review posting form.
- **Wishlist & Cart**: Full add/remove, quantity adjustments with stock boundary validations.
- **Checkout & My Orders**: Prepopulated details from session, billing summaries, and order history listing.
- **Mock Authentication**: Supports customer and admin sign-in credentials.

### Admin Dashboard Module
- **Dashboard Stats**: Cards summarizing total instruments, customer accounts, orders, and total revenue.
- **Product CRUD**: Visual listing with search, paginated directory, dynamic specification builders, create, edit, and delete confirmation overlays.
- **Category CRUD**: Inline forms to expand the class categories and delete safety checks.
- **Order Control**: Complete list of customer orders with shipping state modifiers (Pending, Shipped, Delivered, Cancelled).
- **Directory Inspections**: Detailed directories of customers and reviews.

---

## Technical Stack & Architecture

- **Build Tool**: Vite (React template)
- **CSS Framework**: Bootstrap 5 + Vanilla CSS Variables
- **Icons**: React Icons (Fi pack)
- **HTTP Client**: Axios (with custom fallback support)
- **Database**: Mock JSON database powered by `json-server`
- **State Management**: React Context API
  - `AuthContext`: Authentication session and profile updates.
  - `ProductContext`: Catalog products, reviews, and admin CRUD actions.
  - `CartContext`: Shopping cart additions and stock check thresholds.
  - `WishlistContext`: Wishlist toggles and saved gear checks.
  - `ToastContext`: Dynamic notifications (success, danger, warning, info).

---

## Installation & Running Locally

### Step 1: Install Dependencies
Open your command terminal inside the project directory and run:
```bash
npm install
```

### Step 2: Start Mock Database (JSON Server)
To start the mock API server on port 5000:
```bash
npm run api
```

### Step 3: Run Vite Dev Server
Open a second terminal window and run:
```bash
npm run dev
```
Visit the link provided in terminal (usually `http://localhost:5173`).

> [!NOTE]
> **API Fallback Feature:** If the JSON server is not running, the application will automatically fall back to loading data from `localStorage` initialized with static mock values. The store will remain fully interactive (adding reviews, creating products, placing orders will save locally to your browser).

---

## Quick Access Accounts

To test the role-based redirects and permissions:

### 1. Customer User
- **Email**: `user@musicmart.com`
- **Password**: `password123`

### 2. Admin User
- **Email**: `admin@musicmart.com`
- **Password**: `admin123`
