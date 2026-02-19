# 🔧 Fix: Netlify 404 Error

Your React app needs proper configuration to work on Netlify. Here's how to fix it:

## ❌ What's Happening
When you visit a route like `/products` directly, Netlify tries to find that file, but it doesn't exist. React Router should handle it, but Netlify doesn't know to redirect to `index.html`.

## ✅ Solution

### Step 1: Redeploy to Netlify with Fixed Files
I've updated two files:
- ✅ `frontend/netlify.toml` - Updated with proper redirects
- ✅ `frontend/public/_redirects` - Added redirect rules

### Step 2: Push These Changes to GitHub
```bash
cd frontend
git add netlify.toml public/_redirects
git commit -m "Fix: Add Netlify redirect rules for React Router"
git push
```

### Step 3: Trigger Netlify Redeploy
1. Go to https://netlify.com
2. Select your site
3. Go to **Deploys** tab
4. Click **Trigger deploy** → **Deploy site**
5. Wait 2-3 minutes for rebuild and deployment

### Step 4: Test Your Site
- Visit your Netlify URL
- Try clicking links (should work now!)
- Try visiting `/products` directly

---

## If Still Getting 404

### Option A: Check Environment Variables in Netlify
1. Go to Netlify → Your site
2. Go to **Site settings** → **Build & deploy** → **Environment**
3. Make sure these variables exist:
   ```
   REACT_APP_API_URL = https://your-railway-backend-url.up.railway.app/api
   REACT_APP_STRIPE_PUBLIC_KEY = pk_test_xxxxx
   ```

### Option B: Check Build Logs
1. In Netlify, go to **Deploys** tab
2. Click the failed/successful deploy
3. Scroll down to see build logs
4. Look for errors (usually red text)
5. If you see errors, fix in your code and push again

### Option C: Rebuild from Scratch
If still broken:
1. Delete the Netlify site and create new one
2. Reconnect your GitHub repository
3. Make sure `netlify.toml` exists in frontend folder
4. Let Netlify scan and auto-configure
5. Add environment variables manually
6. Deploy

---

## Common Issues & Fixes

**Issue: "Build failed"**
- Check build logs for errors
- Make sure `npm run build` works locally
- Verify Node version in netlify.toml (should be 18)

**Issue: "Cannot find API"**
- Check REACT_APP_API_URL environment variable
- Must end with `/api`
- Must be your actual Railway backend URL

**Issue: "Still getting 404"**
- Clear browser cache (Ctrl+Shift+Delete)
- Try incognito/private window
- Wait 5 minutes for DNS to propagate
- Redeploy site again

---

## 🔍 Quick Test

After deploying, test these URLs:

1. **Homepage:** `https://your-site.netlify.app/` → Should work ✅
2. **Products:** `https://your-site.netlify.app/products` → Should work ✅
3. **Login:** `https://your-site.netlify.app/login` → Should work ✅
4. **Non-existent:** `https://your-site.netlify.app/fake-page` → Should show 404 page ✅

---

## 📝 Summary of Changes

I've made these fixes:

1. **Updated netlify.toml:**
   - Added proper redirect rule for all routes to /index.html
   - Set up environment variables in all contexts

2. **Added public/_redirects:**
   - This is a backup redirect file Netlify will use
   - Works with React Router to handle all routes

3. **Fixed environment variables:**
   - Added REACT_APP_API_URL to all deployment contexts
   - Added REACT_APP_STRIPE_PUBLIC_KEY

---

## Next Steps

1. ✅ Push changes to GitHub
2. ✅ Trigger Netlify redeploy
3. ✅ Wait 2-3 minutes
4. ✅ Test your website
5. ✅ It should work! 🎉

---

If you're still having issues, check the **Netlify build logs** - they usually show exactly what went wrong!
