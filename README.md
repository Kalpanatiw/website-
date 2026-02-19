# Shopify E-Commerce Platform

A fully-featured e-commerce platform built with Node.js, Express, React, and MongoDB. Complete with product management, shopping cart, user authentication, payment integration, and admin dashboard.

## Project Structure

```
shopify-ecommerce-platform/
├── backend/                 # Node.js/Express backend
│   ├── controllers/        # Route controllers
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── config/             # Configuration files
│   ├── .env                # Environment variables
│   ├── server.js           # Main server file
│   └── package.json        # Backend dependencies
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── contexts/       # React contexts
│   │   ├── hooks/          # Custom hooks
│   │   ├── utils/          # Utility functions
│   │   ├── styles/         # CSS styles
│   │   ├── App.js          # Main app component
│   │   └── index.js        # Entry point
│   ├── public/             # Static assets
│   ├── .env                # Frontend environment variables
│   └── package.json        # Frontend dependencies
├── logs/                   # Application logs
├── README.md               # This file
├── SETUP_GUIDE.md          # Setup instructions
└── docker-compose.yml      # Docker configuration (optional)
```

## Features

- ✅ Product Catalog with Search & Filter
- ✅ User Authentication (JWT)
- ✅ Shopping Cart Management
- ✅ Order Management
- ✅ Payment Integration (Stripe/PayPal)
- ✅ Admin Dashboard
- ✅ Product Management
- ✅ User Profiles
- ✅ Reviews & Ratings
- ✅ Responsive Design
- ✅ Real-time Notifications
- ✅ Inventory Management

## Tech Stack

**Backend:**
- Node.js & Express.js
- MongoDB
- JWT Authentication
- Stripe & PayPal API Integration
- Nodemailer for Email

**Frontend:**
- React.js
- Redux for State Management
- Axios for HTTP
- TailwindCSS for Styling
- React Router for Navigation
- React Icons

## Quick Start

### 1. Prerequisites
- Node.js (v14+)
- MongoDB
- npm or yarn

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm start
```

## API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add to cart
- `PUT /api/cart/update` - Update cart item
- `DELETE /api/cart/:itemId` - Remove from cart

### Orders
- `GET /api/orders` - Get user's orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order details

### Payments
- `POST /api/payments/process` - Process payment
- `POST /api/payments/verify` - Verify payment

## Configuration

See `SETUP_GUIDE.md` for detailed setup instructions.

## License

MIT License - See LICENSE file

## Support

For issues and questions, please create an issue in the repository.
