# API Documentation - Shopify E-Commerce Platform

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected routes require JWT token in header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password@123",
  "confirmPassword": "Password@123"
}

Response: 201 Created
{
  "success": true,
  "token": "eyJhbGc...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "Password@123"
}

Response: 200 OK
```

### Get Profile
```http
GET /auth/me
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "data": { /* user object */ }
}
```

### Update Profile
```http
PUT /auth/update-profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Name",
  "phone": "+1-555-000-0000",
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipcode": "10001",
    "country": "USA"
  }
}
```

### Logout
```http
POST /auth/logout
Authorization: Bearer <token>

Response: 200 OK
```

---

## Product Endpoints

### Get All Products
```http
GET /products?category=Electronics&search=headphones&sort=price-asc&page=1&limit=10

Query Parameters:
- category: Filter by category
- search: Search products by name/description
- sort: price-asc | price-desc | rating | newest
- page: Page number (default: 1)
- limit: Items per page (default: 10)

Response: 200 OK
{
  "success": true,
  "data": [ /* products array */ ],
  "pagination": {
    "total": 100,
    "page": 1,
    "pages": 10
  }
}
```

### Get Product Details
```http
GET /products/:productId

Response: 200 OK
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Wireless Headphones",
    "price": 199.99,
    "discountPrice": 149.99,
    "description": "...",
    "category": "Electronics",
    "stock": 50,
    "images": [...],
    "rating": 4.5,
    "reviews": [...]
  }
}
```

### Get Categories
```http
GET /products/categories

Response: 200 OK
{
  "success": true,
  "data": ["Electronics", "Fashion", "Sports", "Home & Garden"]
}
```

### Add Product Review (Protected)
```http
POST /products/:productId/reviews
Authorization: Bearer <token>
Content-Type: application/json

{
  "rating": 5,
  "comment": "Excellent product!"
}

Response: 201 Created
```

### Create Product (Admin Only)
```http
POST /products
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "name": "New Product",
  "description": "...",
  "price": 99.99,
  "discountPrice": 79.99,
  "category": "Electronics",
  "stock": 100,
  "images": ["url1", "url2"]
}
```

### Update Product (Admin Only)
```http
PUT /products/:productId
Authorization: Bearer <admin-token>
```

### Delete Product (Admin Only)
```http
DELETE /products/:productId
Authorization: Bearer <admin-token>

Response: 200 OK
{
  "success": true,
  "message": "Product deleted successfully"
}
```

---

## Cart Endpoints

### Get Cart (Protected)
```http
GET /cart
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "data": {
    "userId": "...",
    "items": [
      {
        "_id": "...",
        "productId": "...",
        "quantity": 2,
        "price": 149.99
      }
    ],
    "totalPrice": 299.98,
    "totalItems": 2
  }
}
```

### Add to Cart (Protected)
```http
POST /cart/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "...",
  "quantity": 1
}

Response: 200 OK
```

### Update Cart Item (Protected)
```http
PUT /cart/update
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "...",
  "quantity": 2
}
```

### Remove Item from Cart (Protected)
```http
DELETE /cart/:itemId
Authorization: Bearer <token>

Response: 200 OK
```

### Clear Cart (Protected)
```http
DELETE /cart/clear
Authorization: Bearer <token>

Response: 200 OK
```

---

## Order Endpoints

### Get User Orders (Protected)
```http
GET /orders
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "data": [ /* orders array */ ]
}
```

### Create Order (Protected)
```http
POST /orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "shippingAddress": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1-555-000-0000",
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipcode": "10001",
    "country": "USA"
  },
  "billingAddress": { /* same structure */ },
  "paymentMethod": "credit-card"
}

Response: 201 Created
{
  "success": true,
  "data": { /* order object */ }
}
```

### Get Order Details (Protected)
```http
GET /orders/:orderId
Authorization: Bearer <token>

Response: 200 OK
```

### Update Order Status (Admin Only)
```http
PUT /orders/:orderId/status
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "status": "shipped"
}

Allowed statuses: pending, processing, shipped, delivered, cancelled
```

### Cancel Order (Protected)
```http
PUT /orders/:orderId/cancel
Authorization: Bearer <token>

Response: 200 OK
```

### Get All Orders (Admin Only)
```http
GET /orders/admin/all?status=pending&page=1&limit=10
Authorization: Bearer <admin-token>

Query Parameters:
- status: Filter by status
- page: Page number
- limit: Items per page

Response: 200 OK
```

---

## Payment Endpoints

### Get Payment Methods (Protected)
```http
GET /payments/methods
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "data": [
    { "id": "credit-card", "name": "Credit Card" },
    { "id": "paypal", "name": "PayPal" },
    { "id": "debit-card", "name": "Debit Card" },
    { "id": "wallet", "name": "Wallet" }
  ]
}
```

### Process Stripe Payment (Protected)
```http
POST /payments/process-stripe
Authorization: Bearer <token>
Content-Type: application/json

{
  "orderId": "...",
  "token": "stripe-token"
}

Response: 200 OK
{
  "success": true,
  "data": {
    "orderId": "...",
    "transactionId": "...",
    "status": "completed"
  }
}
```

### Verify Payment (Protected)
```http
POST /payments/verify
Authorization: Bearer <token>
Content-Type: application/json

{
  "orderId": "...",
  "transactionId": "..."
}

Response: 200 OK
```

### Refund Payment (Protected)
```http
POST /payments/refund
Authorization: Bearer <token>
Content-Type: application/json

{
  "orderId": "...",
  "reason": "customer_request"
}

Response: 200 OK
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Please provide required fields"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "User role is not authorized to access this route"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "message": "Server error message"
}
```

---

## Rate Limiting

API is rate-limited to prevent abuse:
- **Window**: 15 minutes
- **Max Requests**: 100 per window
- **Headers**:
  - `X-RateLimit-Limit`: 100
  - `X-RateLimit-Remaining`: 99
  - `X-RateLimit-Reset`: timestamp

---

## Status Codes

- `200` OK
- `201` Created
- `400` Bad Request
- `401` Unauthorized
- `403` Forbidden
- `404` Not Found
- `500` Server Error

---

## Testing with cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","password":"Test@123","confirmPassword":"Test@123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test@123"}'

# Get Products
curl http://localhost:5000/api/products

# Add to Cart
curl -X POST http://localhost:5000/api/cart/add \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"productId":"...","quantity":1}'
```

---

For more details, check the source code in `controllers/`, `routes/`, and `models/` folders.
