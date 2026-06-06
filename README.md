# Express.js E-Commerce API

<p align="center">
  <img src="https://skillicons.dev/icons?i=nodejs,express,mongodb" alt="Node.js Express.js MongoDB" />
</p>

<p align="center">
  <strong>A scalable E-Commerce REST API built with Node.js, Express.js, and MongoDB.</strong>
</p>

<p align="center">
  RESTful API • Authentication • Authorization • Product Management • Orders • Payments
</p>

---

## Overview

This project is a backend RESTful API for an E-Commerce platform built using Express.js and MongoDB. It follows modern backend development practices and provides a solid foundation for building scalable online stores.

The API includes authentication, authorization, product management, categories, brands, shopping cart, wishlist, reviews, orders, and payment processing.

---

## Features

### Authentication & Authorization

- User Registration
- User Login
- JWT Authentication
- Password Reset
- Protected Routes
- Role-Based Access Control

### Categories

- Create Category
- Update Category
- Delete Category
- Get Categories

### Subcategories

- Create Subcategory
- Update Subcategory
- Delete Subcategory
- Get Subcategories

### Brands

- Create Brand
- Update Brand
- Delete Brand
- Get Brands

### Products

- Create Product
- Update Product
- Delete Product
- Search Products
- Filter Products
- Sort Products
- Pagination

### Reviews & Ratings

- Add Review
- Update Review
- Delete Review
- Product Ratings

### Wishlist

- Add Product To Wishlist
- Remove Product From Wishlist
- Get User Wishlist

### User Addresses

- Add Address
- Update Address
- Delete Address
- Get Addresses

### Shopping Cart

- Add Product To Cart
- Update Product Quantity
- Remove Product From Cart
- Clear Cart

### Coupons

- Create Coupon
- Apply Coupon
- Discount Calculation

### Orders

- Create Cash Orders
- Create Online Orders
- Order Tracking
- Order Management

### Payments

- Online Payment Integration
- Payment Verification
- Payment Success Handling

### Image Upload & Processing

- Single Image Upload
- Multiple Images Upload
- Image Optimization
- Image Processing

---

## Tech Stack

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

### Authentication & Security

- JWT
- bcrypt
- Role-Based Authorization

### Development Tools

- Nodemon
- Morgan
- Dotenv
- ESLint

---

## Project Structure

```text
.
├── config
│   └── database.config.js
│
├── middlewares
│
├── models
│
├── routes
│
├── services
│
├── uploads
│
├── utils
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

---

## Getting Started

### Clone Repository

```bash
git clone https://github.com/ziadhanii/express-js-ecommerce-api.git

cd express-js-ecommerce-api
```

### Install Dependencies

```bash
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=8080

NODE_ENV=development

DATABASE_URL=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

JWT_EXPIRES_IN=7d
```

### Run Development Server

```bash
npm run dev
```

### Run Production Server

```bash
npm start
```

---

## Available API Modules

- Authentication
- Users
- Categories
- Subcategories
- Brands
- Products
- Reviews
- Wishlist
- Addresses
- Cart
- Coupons
- Orders
- Payments

---

## Security

This project follows common backend security practices:

- Environment Variables
- Password Hashing
- JWT Authentication
- Request Validation
- Centralized Error Handling
- Role-Based Authorization

---

## Future Enhancements

- Swagger Documentation
- Docker Support
- Redis Caching
- Email Notifications
- Automated Testing
- CI/CD Pipelines
- Cloud Storage Integration
- Microservices Architecture

---

## Author

### Ziad Hany

Backend Developer

**Tech Stack**

- Node.js
- Express.js
- NestJS
- ASP.NET Core
- MongoDB
- SQL Server

---

## License

This project is licensed under the MIT License.