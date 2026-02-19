# Quick Start Guide - Shopify E-Commerce Platform

## 🚀 Getting Started (5 minutes)

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas cloud)
- Git

### 1️⃣ Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
cp .env.example .env

# Edit .env with your configuration
# Linux/Mac: nano .env
# Windows: notepad .env
```

**Minimal .env Setup:**
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/shopify-db
JWT_SECRET=your_very_secure_secret_key_change_this
STRIPE_PUBLIC_KEY=sk_test_your_key
STRIPE_SECRET_KEY=sk_test_your_key
FRONTEND_URL=http://localhost:3000
```

**Start Backend:**
```bash
# Development
npm run dev

# Production
npm start
```

✅ Backend will run on `http://localhost:5000`

### 2️⃣ Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

**Frontend .env:**
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_STRIPE_PUBLIC_KEY=pk_test_your_key
```

**Start Frontend:**
```bash
npm start
```

✅ Frontend will open on `http://localhost:3000`

---

## 📦 Database Setup

### Option 1: Local MongoDB

#### Windows:
1. Download from https://www.mongodb.com/try/download/community
2. Install with default settings
3. MongoDB will run as a service automatically

#### Mac:
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux:
```bash
sudo apt-get update
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

### Option 2: MongoDB Atlas (Cloud)

1. Visit https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create new cluster
4. Get connection string
5. Update `MONGODB_URI` in `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/shopify-db
   ```

---

## 🌱 Seed Sample Data

After backend is running:

```bash
cd backend
npm run seed
```

**Test Accounts Created:**
- Admin: admin@shopify.com / Admin@123
- User: john@example.com / Password@123

---

## 📝 Common Configuration

### Stripe Integration
1. Go to https://dashboard.stripe.com
2. Copy API keys from Dashboard
3. Update .env:
   ```
   STRIPE_PUBLIC_KEY=pk_test_xxxxx
   STRIPE_SECRET_KEY=sk_test_xxxxx
   ```

### Email Configuration (Gmail SMTP)
1. Enable 2-Factor Authentication on Gmail
2. Create App Password
3. Update .env:
   ```
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   ```

### PayPal Integration
1. Go to https://developer.paypal.com
2. Create sandbox app
3. Update .env:
   ```
   PAYPAL_CLIENT_ID=xxxxx
   PAYPAL_SECRET=xxxxx
   PAYPAL_MODE=sandbox
   ```

---

## 🧪 Testing the Application

### 1. Test Backend API
```bash
# Health Check
curl http://localhost:5000/api/health

# Get Products
curl http://localhost:5000/api/products

# Register User
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "Test@123",
    "confirmPassword": "Test@123"
  }'
```

### 2. Test Frontend
- Open http://localhost:3000
- Register/Login
- Browse products
- Add to cart
- Checkout

---

## 🔧 Troubleshooting

### MongoDB Connection Error
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB on Mac
brew services start mongodb-community

# Start MongoDB on Windows
net start MongoDB

# For Linux
sudo systemctl start mongodb
```

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or use different port
PORT=5001 npm run dev
```

### CORS Error
- Check `FRONTEND_URL` in backend `.env`
- Make sure URLs match (including http/https)
- Restart backend after changes

### Module Not Found
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Port 3000 Already in Use
```bash
# Use different port
PORT=3001 npm start
```

---

## 📁 Key Folders Structure

**Backend:**
- `controllers/` - Business logic
- `models/` - Database schemas
- `routes/` - API endpoints
- `middleware/` - Auth, errors
- `config/` - Configuration

**Frontend:**
- `components/` - Reusable components
- `pages/` - Page components
- `contexts/` - State management
- `hooks/` - Custom React hooks
- `utils/` - Helper functions

---

## 🚀 Production Deployment

### Backend (Heroku)
```bash
heroku login
heroku create your-app-name
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_secure_key
git push heroku main
```

### Frontend (Vercel)
```bash
npm i -g vercel
vercel
```

### Environment Variables for Production
- Use strong JWT_SECRET (32+ characters)
- Use production Stripe/PayPal keys
- Update FRONTEND_URL to your domain
- Enable HTTPS

---

## 📚 API Documentation

See API_DOCS.md for complete endpoint documentation.

## 🆘 Getting Help

1. Check error messages in console
2. Review logs in `/logs` folder
3. Check database connection
4. Verify environment variables
5. Check browser DevTools (Frontend issues)

---

## ✅ Checklist Before Production

- [ ] Environment variables configured
- [ ] Database backup tested
- [ ] Stripe/PayPal keys updated
- [ ] CORS properly configured
- [ ] Error handling implemented
- [ ] Logging configured
- [ ] Security headers enabled
- [ ] HTTPS enabled
- [ ] Password requirements enforced
- [ ] Rate limiting enabled
- [ ] Data validation in place

---

## 🎉 You're All Set!

Your Shopify E-Commerce platform is ready to use. Start developing and deploying!

For detailed information, check:
- README.md - Project overview
- SETUP_GUIDE.md - Detailed setup
- API_DOCS.md - API documentation
