<<<<<<< HEAD
# Inventory-System
This is a **Mini SaaS Style** Order and Inventory Management System developed as a technical assessment for the Junior Full-Stack Developer
=======
# 🛒 Nordic Multi-User Order & Inventory System

This is a **Mini SaaS Style** Order and Inventory Management System developed as a technical assessment for the Junior Full-Stack Developer position at **Nordic Group Limited**.

The system allows authenticated users to browse products, manage a shopping cart, and place orders with real-time stock management.

## 🛠 Tech Stack

- **Backend:** Laravel 10
- **Frontend:** Vue.js 3 (Options API) & Vuetify 3
- **State Management:** Vuex
- **Authentication:** Laravel Sanctum
- **Database:** MySQL
- **Tooling:** Laravel Mix / Axios

## ✨ Key Features & Business Logic

- **Simplified Authentication:** Secure Login/Logout using Laravel Sanctum.
- **Real-time Stock Management:** Automatically decrements stock levels upon successful order placement.
- **Atomic Transactions:** Uses `DB::transaction` to ensure data integrity. If an order fails, all changes are rolled back automatically.
- **Pessimistic Locking:** Implemented `lockForUpdate()` during the checkout process to prevent **Race Conditions** (e.g., two users buying the last item simultaneously).
- **Automated Calculations:** Backend logic to calculate `total_price` based on current product prices to prevent frontend price manipulation.

## 📥 Installation & Setup

### 1. Prerequisites

- PHP 8.2+
- Composer
- Node.js & NPM
- MySQL

### 2. Backend Installation

```bash
composer install
cp .env.example .env
php artisan key:generate
```


Create a database and update your .env file
```
DB_DATABASE=your_db_name
DB_USERNAME=your_db_username
DB_PASSWORD=your_db_password
```

Run migrations and seeders to get sample products:
```
php artisan migrate:fresh --seed
```

### 3. Frontend Setup
```
npm install
npm run dev # or npm run production
```


### 4. Start Server
```
php artisan serve
```


---


## 🔐 Test Accounts

### Option 1: Manual Registration
You can manually create a new account via the **Register** page on the frontend. The system will automatically handle password hashing and session management.

### Option 2: Seeded Accounts
Alternatively, you can use these pre-seeded accounts after running `php artisan migrate:fresh --seed`:

| Name  | Email            | Password |
|-------|------------------|----------|
| Alice | alice@gmail.com  | password |
| David | david@gmail.com  | password |
| Frank | frank@gmail.com  | password |
| Grace | grace@gmail.com  | password |


## 🔗 Live Demo
Visit: [https://code.zakerxa.com](https://code.zakerxa.com)

```
>>>>>>> 175f6a7 (Initial commit)
