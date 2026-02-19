#!/bin/bash

# 🚀 QUICK DEPLOYMENT SCRIPT
# This script helps you prepare your project for deployment

echo "🚀 Shopify E-Commerce Platform - Deployment Preparation"
echo "=================================================="
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git from https://git-scm.com"
    exit 1
fi

echo "✅ Git found"
echo ""

# Create GitHub repositories
echo "📦 STEP 1: Create GitHub Repositories"
echo "1. Go to https://github.com/new"
echo "2. Create 'shopify-ecommerce-backend' repository"
echo "3. Create 'shopify-ecommerce-frontend' repository"
echo ""
echo "⏸️  Press Enter when you've created both repositories..."
read

# Setup backend
echo ""
echo "📤 STEP 2: Setting up Backend Repository"
echo "Enter your GitHub username:"
read github_username

backend_repo="git@github.com:$github_username/shopify-ecommerce-backend.git"

echo "Backend repo URL: $backend_repo"
echo "Setting up backend..."

cd backend
git init
git add .
git commit -m "Initial commit: Shopify Backend"
git branch -M main
git remote add origin $backend_repo
git push -u origin main

echo "✅ Backend pushed to GitHub"
echo ""

# Setup frontend
echo "📤 STEP 3: Setting up Frontend Repository"

frontend_repo="git@github.com:$github_username/shopify-ecommerce-frontend.git"

echo "Frontend repo URL: $frontend_repo"
echo "Setting up frontend..."

cd ../frontend
git init
git add .
git commit -m "Initial commit: Shopify Frontend"
git branch -M main
git remote add origin $frontend_repo
git push -u origin main

echo "✅ Frontend pushed to GitHub"
echo ""

echo "=================================================="
echo "🎉 PREPARATION COMPLETE!"
echo ""
echo "Next Steps:"
echo "1. Go to https://railway.app"
echo "2. Deploy the backend repository"
echo "3. Go to https://netlify.com"
echo "4. Deploy the frontend repository"
echo ""
echo "For detailed instructions, see: DEPLOYMENT_GUIDE.md"
echo "=================================================="
