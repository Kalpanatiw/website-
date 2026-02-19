# Setup Guide - Shopify E-Commerce Platform

## Prerequisites Installation

### 1. Install Node.js
Download from https://nodejs.org/ (LTS version recommended)

### 2. Install MongoDB
- Local: https://www.mongodb.com/try/download/community
- Or use MongoDB Atlas (Cloud): https://www.mongodb.com/cloud/atlas

### 3. Get API Keys
- **Stripe**: https://dashboard.stripe.com/
- **PayPal**: https://developer.paypal.com/
- **SendGrid** (optional): https://sendgrid.com/

## Step-by-Step Setup

### Backend Setup

1. Navigate to backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/shopify-db
   JWT_SECRET=your_jwt_secret_key_here_change_in_production
   
   # Stripe
   STRIPE_PUBLIC_KEY=your_stripe_public_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   
   # PayPal
   PAYPAL_CLIENT_ID=your_paypal_client_id
   PAYPAL_SECRET=your_paypal_secret
   
   # Email Configuration
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_email_password
   
   # Frontend URL
   FRONTEND_URL=http://localhost:3000
   ```

4. Start MongoDB (if using local):
   ```bash
   mongod
   ```

5. Seed the database (optional):
   ```bash
   npm run seed
   ```

6. Start backend server:
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```
   REACT_APP_API_URL=http://localhost:5000
   REACT_APP_STRIPE_PUBLIC_KEY=your_stripe_public_key
   ```

4. Start development server:
   ```bash
   npm start
   ```
   Application will open on `http://localhost:3000`

## Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  avatar: String,
  role: String (user/admin),
  phone: String,
  address: {
    street: String,
    city: String,
    state: String,
    zipcode: String,
    country: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Products Collection
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  discountPrice: Number,
  category: String,
  stock: Number,
  images: [String],
  rating: Number,
  reviews: [{
    userId: ObjectId,
    rating: Number,
    comment: String,
    createdAt: Date
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### Cart Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  items: [{
    productId: ObjectId,
    quantity: Number,
    price: Number
  }],
  totalPrice: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Orders Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  items: [{
    productId: ObjectId,
    quantity: Number,
    price: Number
  }],
  totalAmount: Number,
  status: String (pending/processing/shipped/delivered),
  shippingAddress: Object,
  paymentMethod: String,
  paymentStatus: String,
  trackingNumber: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Available Scripts

### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests
- `npm run seed` - Seed database with sample data

### Frontend
- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from create-react-app

## API Testing

Use Postman or Thunder Client:
1. Import the API collection
2. Set up environment variables
3. Test endpoints with sample data

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify network access if using MongoDB Atlas

### Port Already in Use
```bash
# Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### CORS Issues
- Check FRONTEND_URL in backend .env
- Verify CORS configuration in server.js

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

## Deployment

### Deploy Backend (Heroku)
```bash
heroku create your-app-name
heroku addons:create mongolab
git push heroku main
```

### Deploy Frontend (Vercel)
```bash
npm i -g vercel
vercel
```

## Security Best Practices

1. ✅ Use strong JWT secret
2. ✅ Hash passwords with bcrypt
3. ✅ Validate all inputs
4. ✅ Use HTTPS in production
5. ✅ Protect sensitive routes with middleware
6. ✅ Rate limiting on API endpoints
7. ✅ CORS properly configured
8. ✅ SQL injection prevention (using MongoDB with validation)

## Additional Resources

- Express.js: https://expressjs.com/
- React: https://react.dev/
- MongoDB: https://docs.mongodb.com/
- Stripe API: https://stripe.com/docs/api
- PayPal API: https://developer.paypal.com/docs/

## Support

For issues, please check:
1. Console logs
2. Browser DevTools
3. MongoDB connection
4. Environment variables
5. API endpoint availability
