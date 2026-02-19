# Deployment Guide - Shopify E-Commerce Platform

## 🚀 Deployment Options

### Option 1: Heroku + Vercel (Recommended for Beginners)

#### Backend Deployment (Heroku)

**Prerequisites:**
- Heroku account (free tier available)
- Heroku CLI installed
- Git installed

**Steps:**

1. **Create Heroku App**
```bash
heroku login
cd backend
heroku create your-app-name
```

2. **Set Environment Variables**
```bash
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_super_secure_key_32_chars_min
heroku config:set STRIPE_SECRET_KEY=sk_live_xxxx
heroku config:set STRIPE_PUBLIC_KEY=pk_live_xxxx
heroku config:set PAYPAL_CLIENT_ID=xxxxx
heroku config:set PAYPAL_SECRET=xxxxx
heroku config:set PAYPAL_MODE=live
heroku config:set MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/shopify-db
heroku config:set FRONTEND_URL=https://your-frontend.vercel.app
```

3. **Deploy**
```bash
git push heroku main
heroku logs --tail
```

4. **Verify**
```bash
heroku open
# Visit https://your-app.herokuapp.com/api/health
```

#### Frontend Deployment (Vercel)

**Prerequisites:**
- Vercel account
- GitHub account

**Steps:**

1. **Push to GitHub**
```bash
git add .
git commit -m "Prepare for deployment"
git push origin main
```

2. **Connect to Vercel**
- Go to https://vercel.com
- Click "New Project"
- Import your GitHub repo
- Select `/frontend` as root directory

3. **Environment Variables**
- Add `REACT_APP_API_URL=https://your-app.herokuapp.com`
- Add `REACT_APP_STRIPE_PUBLIC_KEY=pk_live_xxxx`

4. **Deploy**
- Vercel auto-deploys on git push

---

### Option 2: AWS Deployment

#### Backend (EC2 + RDS)

1. **Create EC2 Instance**
   - Ubuntu 20.04 LTS
   - t2.micro (free tier)
   - Open ports 80, 443, 5000

2. **Install Dependencies**
```bash
ssh -i key.pem ec2-user@your-instance
sudo apt update
sudo apt install node.js npm
sudo apt install nginx
```

3. **Deploy Backend**
```bash
git clone your-repo
cd backend
npm install
PM2 setup for process management
```

4. **Setup MongoDB**
   - Use AWS RDS or MongoDB Atlas
   - Update connection string

5. **Setup Nginx**
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:5000;
    }
}
```

#### Frontend (S3 + CloudFront)

1. **Build Frontend**
```bash
cd frontend
npm run build
```

2. **Upload to S3**
   - Create S3 bucket
   - Enable static website hosting
   - Upload `build/` folder contents

3. **Setup CloudFront**
   - Create distribution
   - Set S3 as origin
   - Enable HTTPS

---

### Option 3: DigitalOcean

#### Droplet Setup

1. **Create Droplet**
   - Choose Ubuntu 20.04
   - Size: $5/month (512MB RAM minimum)

2. **Initial Setup**
```bash
# SSH into droplet
ssh root@your_ip

# Update system
apt update && apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
apt install -y nodejs

# Install MongoDB
apt install -y mongodb

# Install Nginx
apt install -y nginx

# Install PM2
npm install -g pm2
```

3. **Deploy Application**
```bash
# Clone repo
git clone your-repo
cd backend
npm install
pm2 start server.js --name "shopify-api"
pm2 startup
pm2 save
```

4. **Setup Domain**
   - Point domain to Droplet IP
   - Setup SSL with Let's Encrypt

```bash
apt install certbot python3-certbot-nginx
certbot certonly --nginx -d your-domain.com
```

---

### Option 4: Docker Containerization

#### Dockerfile (Backend)
```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

#### Dockerfile (Frontend)
```dockerfile
FROM node:16-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### docker-compose.yml
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://mongo:27017/shopify
      - NODE_ENV=production
    depends_on:
      - mongo

  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    depends_on:
      - backend

  mongo:
    image: mongo:5.0
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:
```

**Deploy:**
```bash
docker-compose up -d
```

---

## 🔒 SSL/HTTPS Setup

### Using Let's Encrypt (Free)

```bash
# Install Certbot
apt install certbot python3-certbot-nginx

# Get certificate
certbot certonly --nginx -d yourdomain.com -d www.yourdomain.com

# Nginx config
server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;
    
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    
    location / {
        proxy_pass http://localhost:5000;
    }
}

# Auto-renew
certbot renew --dry-run
```

---

## 📊 Monitoring & Logging

### PM2 Monitoring
```bash
pm2 monit
pm2 logs
pm2 status
```

### Error Tracking (Optional)
```bash
npm install sentry
```

### Database Monitoring
- MongoDB Atlas: Built-in monitoring
- Local: Use mongod --logpath

---

## 🔄 CI/CD Pipeline

### GitHub Actions
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{ secrets.HEROKU_API_KEY }}
          heroku_app_name: your-app-name
          heroku_email: your-email@example.com
```

---

## 📈 Performance Optimization

### Backend
- Enable gzip compression
- Set proper cache headers
- Use CDN for images
- Database indexing
- Query optimization

### Frontend
- Code splitting
- Lazy loading
- Image optimization
- Minification
- Caching strategies

---

## 🔐 Production Checklist

- [ ] Environment variables set
- [ ] SSL/HTTPS enabled
- [ ] Database backups configured
- [ ] Error logging enabled
- [ ] Monitoring setup
- [ ] Rate limiting active
- [ ] CORS properly configured
- [ ] Payment keys production-ready
- [ ] Domain configured
- [ ] Email service working
- [ ] Security headers set
- [ ] Database optimization done
- [ ] Scaling plan ready
- [ ] Backup strategy documented
- [ ] Incident response plan

---

## 📞 Deployment Troubleshooting

### Heroku
```bash
# Check logs
heroku logs --tail

# Restart dyno
heroku restart

# Check config vars
heroku config
```

### General Issues

**Application won't start:**
- Check environment variables
- Verify database connection
- Check error logs
- Verify Node.js version

**Database connection failed:**
- Verify MongoDB connection string
- Check IP whitelist (MongoDB Atlas)
- Verify credentials
- Test connection locally

**Memory issues:**
- Increase dyno size (Heroku)
- Optimize code
- Clear old logs
- Monitor memory usage

---

## 💾 Database Backup

### MongoDB Atlas
- Automatic daily backups
- 30-day retention
- Point-in-time restore

### Local MongoDB
```bash
mongodump --uri "mongodb://localhost:27017/shopify-db"
mongorestore --uri "mongodb://localhost:27017" dump/
```

---

## 🔄 Database Migration

```javascript
// Create migration script
const migrate = async () => {
  // Your migration logic
};
```

---

## 📊 Scaling Strategy

1. **Vertical Scaling**: Increase server resources
2. **Horizontal Scaling**: Multiple server instances + load balancer
3. **Database Optimization**: Indexing, sharding
4. **Caching**: Redis for session/data caching
5. **CDN**: Cloudflare for static assets

---

For more information:
- Heroku: https://devcenter.heroku.com/
- AWS: https://aws.amazon.com/
- DigitalOcean: https://www.digitalocean.com/
- Docker: https://www.docker.com/
- Vercel: https://vercel.com/
