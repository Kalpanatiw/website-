# 🚀 COMPLETE DEPLOYMENT GUIDE - Shopify E-Commerce Platform

This guide will walk you through deploying your full-stack Shopify e-commerce platform to production using Railway.app (Backend) and Netlify (Frontend).

## 📋 Pre-Deployment Checklist

Before you start, make sure you have:
- [ ] GitHub account (https://github.com)
- [ ] Railway.app account (https://railway.app)
- [ ] Netlify account (https://netlify.com)
- [ ] MongoDB Atlas account for cloud database (https://mongodb.com/cloud/atlas)
- [ ] Stripe account for payments (https://stripe.com)

---

## 🗄️ STEP 1: Set Up MongoDB Atlas (Cloud Database)

### 1.1 Create MongoDB Cluster
1. Go to https://mongodb.com/cloud/atlas
2. Sign up or log in
3. Click **Create a Deployment**
4. Choose **Free Shared** tier
5. Select your region (closest to your users)
6. Click **Create Deployment**

### 1.2 Create Database User
1. In MongoDB Atlas, go to **Database Access**
2. Click **Add New Database User**
3. Choose **Password** authentication
4. Set Username: `shopify_user`
5. Set Password: (create a strong password - save it!)
6. Click **Add User**

### 1.3 Get Connection String
1. Go to **Databases** > Your Cluster
2. Click **Connect**
3. Choose **Drivers > Node.js**
4. Copy the connection string it shows
5. Replace `<username>` with `shopify_user`
6. Replace `<password>` with your password
7. Replace `<myFirstDatabase>` with `shopify-ecommerce`
8. Copy the full connection string - you'll need this in Railway

---

## 🚂 STEP 2: Deploy Backend to Railway.app

### 2.1 Create GitHub Repository
1. Go to https://github.com/new
2. Create a new repository named `shopify-ecommerce-backend`
3. Clone it: `git clone https://github.com/YOUR-USERNAME/shopify-ecommerce-backend.git`
4. Copy all files from your `backend/` folder into this repo
5. Create a `.gitignore` file:
   ```
   node_modules/
   .env
   .DS_Store
   *.log
   dist/
   ```
6. Commit and push:
   ```bash
   git add .
   git commit -m "Initial commit: Backend setup"
   git push -u origin main
   ```

### 2.2 Deploy to Railway
1. Go to https://railway.app
2. Sign up/login with GitHub
3. Click **New Project** > **Deploy from GitHub repo**
4. Select your `shopify-ecommerce-backend` repository
5. Railway will automatically detect it's a Node.js project
6. Click **Deploy**

### 2.3 Add Environment Variables to Railway
1. After deployment, go to your Rails project
2. Click on the **backend** service
3. Go to **Variables**
4. Add all variables from `.env.example`:
   ```
   PORT=5000
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://shopify_user:YOUR_PASSWORD@cluster.mongodb.net/shopify-ecommerce?retryWrites=true&w=majority
   JWT_SECRET=your-super-secret-key-123456789
   STRIPE_PUBLIC_KEY=pk_live_xxxxx
   STRIPE_SECRET_KEY=sk_live_xxxxx
   FRONTEND_URL=https://your-netlify-app.netlify.app
   ```

### 2.4 Get Your Backend URL
1. In Railway dashboard, go to your **backend** service
2. Look for the **Domains** section
3. Copy the URL (something like `https://shopify-backend-production.up.railway.app`)
4. Save this - you'll need it for the frontend!

---

## 🌐 STEP 3: Deploy Frontend to Netlify

### 3.1 Prepare Frontend Code
1. Go to your `frontend/` directory
2. Create a `.env.production` file:
   ```
   REACT_APP_API_URL=https://your-railway-backend-url.up.railway.app/api
   REACT_APP_STRIPE_PUBLIC_KEY=pk_live_xxxxx
   ```
   (Replace the backend URL with the one you got from Railway!)

### 3.2 Create Frontend GitHub Repository
1. Go to https://github.com/new
2. Create a new repository named `shopify-ecommerce-frontend`
3. Clone it: `git clone https://github.com/YOUR-USERNAME/shopify-ecommerce-frontend.git`
4. Copy all files from your `frontend/` folder
5. Create `.gitignore`:
   ```
   node_modules/
   .env
   .env.local
   .DS_Store
   build/
   *.log
   ```
6. Commit and push:
   ```bash
   git add .
   git commit -m "Initial commit: Frontend setup"
   git push -u origin main
   ```

### 3.3 Deploy to Netlify
1. Go to https://netlify.com
2. Click **Add new site** > **Import an existing project**
3. Select GitHub and authorize
4. Choose your `shopify-ecommerce-frontend` repository
5. Configure build settings:
   - **Base directory**: `/` (root)
   - **Build command**: `npm run build`
   - **Publish directory**: `build`
6. Add Environment Variables:
   - Click **Environment** section
   - Add `REACT_APP_API_URL`: `https://your-railway-backend-url.up.railway.app/api`
   - Add `REACT_APP_STRIPE_PUBLIC_KEY`: `pk_live_xxxxx`
7. Click **Deploy Site**

### 3.4 Get Your Frontend URL
1. After deployment completes, Netlify gives you a URL
2. It looks like: `https://sleepy-mountain-12345.netlify.app`
3. Save this URL!

---

## 📝 STEP 4: Update Backend with Frontend URL

After you have your Netlify frontend URL, you need to update your Railway backend:

1. Go to Railway dashboard
2. Select your backend service
3. Go to **Variables**
4. Update `FRONTEND_URL` to your Netlify URL
5. Click **Deploy**

---

## 💳 STEP 5: Configure Stripe (Payment Processing)

### 5.1 Get Stripe Keys
1. Go to https://stripe.com
2. Create/Login to your account
3. Go to **Developers** > **API Keys**
4. You'll see:
   - **Publishable Key**: `pk_live_xxxxx` (for frontend)
   - **Secret Key**: `sk_live_xxxxx` (for backend)

### 5.2 Add to Railway
1. Go to Railway backend variables
2. Update `STRIPE_PUBLIC_KEY` and `STRIPE_SECRET_KEY`
3. Deploy

### 5.3 Add to Netlify
1. Go to Netlify frontend settings
2. Update environment variable: `REACT_APP_STRIPE_PUBLIC_KEY`
3. Redeploy

---

## 🧪 STEP 6: Test Your Deployment

### Test Backend API
1. Open your browser
2. Visit: `https://your-railway-backend-url.up.railway.app/api/health`
3. You should see a success response

### Test Frontend
1. Visit your Netlify URL
2. Test all pages:
   - [ ] Home page loads
   - [ ] Products page works
   - [ ] Cart functionality works
   - [ ] Login/Register pages work
   - [ ] Checkout works
   - [ ] Projects page shows your other apps

### Test API Connection
1. Go to Products page
2. Check Network tab in browser DevTools
3. Verify API calls go to your Railway backend URL

---

## 🎉 FINAL URLS TO SUBMIT

After successful deployment, you'll have:

**Frontend URL (Netlify):**
```
https://your-app-name.netlify.app
```

**Backend URL (Railway):**
```
https://shopify-backend-production.up.railway.app
```

**API Base URL:**
```
https://shopify-backend-production.up.railway.app/api
```

---

## 🔒 Security Best Practices

1. **Never commit `.env` files** - use `.env.example` as template
2. **Change JWT_SECRET** - use a strong random string
3. **Use HTTPS only** - both Railway and Netlify use HTTPS by default
4. **Enable CORS properly** - update `FRONTEND_URL` in backend
5. **Stripe Webhook** - set up in Stripe dashboard pointing to `/api/webhook/stripe`

---

## 🆘 Troubleshooting

### Backend not connecting?
- Check MongoDB URI in Railway variables
- Verify IP whitelist in MongoDB Atlas (allow all IPs)
- Check CORS settings - `FRONTEND_URL` must match your Netlify URL

### Frontend build fails?
- Check Node version in netlify.toml
- Verify all dependencies in package.json
- Check for missing `.env` variables

### API 404 errors?
- Ensure backend URL in `REACT_APP_API_URL` is correct
- Verify `/api/` path is included in the URL
- Check backend is running with `npm start`

### Payment not working?
- Use Stripe test keys (pk_test_*, sk_test_*)
- For production, use live keys (pk_live_*, sk_live_*)
- Update test keys and redeploy for testing

---

## 📞 Support Resources

- Railway Docs: https://docs.railway.app
- Netlify Docs: https://docs.netlify.com
- MongoDB Atlas: https://docs.atlas.mongodb.com
- Stripe Docs: https://stripe.com/docs

---

**Congratulations! Your Shopify e-commerce platform is now live! 🎉🚀**
