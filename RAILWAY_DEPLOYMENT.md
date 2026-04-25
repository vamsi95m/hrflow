# HRFlow - Railway Deployment Guide

Deploy HRFlow to Railway in minutes! Railway is modern, fast, and perfect for full-stack applications.

## 🚀 Why Railway?

✅ **Simple Deployment** - Connect GitHub and deploy automatically  
✅ **PostgreSQL Included** - Database setup in one click  
✅ **Free Tier** - $5/month free credits  
✅ **Auto-scaling** - Handles traffic automatically  
✅ **Environment Variables** - Easy configuration  
✅ **Custom Domain** - Add your own domain  

---

## 📋 Step-by-Step Deployment

### Step 1: Create Railway Account

1. Go to https://railway.app
2. Click "Start Free"
3. Sign up with GitHub (recommended)
4. Authorize Railway to access your GitHub

### Step 2: Create New Project

1. Click "Create New Project"
2. Select "Deploy from GitHub repo"
3. Select `vamsi95m/hrflow` repository
4. Click "Deploy"

Railway will automatically detect it's a Node.js project!

### Step 3: Add PostgreSQL Database

1. In your Railway project, click "Add Service"
2. Select "PostgreSQL"
3. Railway creates a database automatically
4. Copy the `DATABASE_URL` (you'll need it)

### Step 4: Configure Environment Variables

In Railway project settings, add these variables:

```
NODE_ENV=production
JWT_SECRET=your-super-secret-key-change-this-to-something-random
DATABASE_URL=postgresql://... (auto-filled by Railway)
CLIENT_URL=https://your-app.railway.app
PORT=3000
```

**How to set variables:**
1. Click on your app service
2. Go to "Variables" tab
3. Add each variable
4. Click "Save"

### Step 5: Configure Build & Start Commands

In Railway, set these commands:

**Build Command:**
```bash
npm install && cd client && npm install && npm run build && cd ..
```

**Start Command:**
```bash
node server/index.js
```

**How to set:**
1. Click on your app service
2. Go to "Settings"
3. Set "Build Command" and "Start Command"
4. Save

### Step 6: Initialize Database

After first deployment, initialize the database:

1. Go to Railway project
2. Click "PostgreSQL" service
3. Click "Connect"
4. Run this command:

```bash
psql $DATABASE_URL < server/schema.sql
```

Or use Railway's terminal:
1. Click your app service
2. Go to "Deployments"
3. Click latest deployment
4. Open "Logs"
5. Run the psql command

### Step 7: Deploy

1. Railway automatically deploys when you push to GitHub
2. Watch the deployment in real-time
3. Once complete, you get a URL like: `https://hrflow-production.railway.app`

---

## ✅ Verify Deployment

After deployment:

1. Visit your Railway URL
2. Test the landing page
3. Try registering a company
4. Add an employee
5. Check admin dashboard

---

## 🔧 Environment Variables Reference

```bash
# Required
NODE_ENV=production
JWT_SECRET=your-random-secret-key-min-32-chars
DATABASE_URL=postgresql://user:password@host:port/dbname
CLIENT_URL=https://your-domain.railway.app

# Optional
PORT=3000
```

---

## 🌐 Add Custom Domain

### Step 1: Buy Domain
- GoDaddy, Namecheap, Route53, etc.

### Step 2: Configure in Railway

1. Go to your Railway project
2. Click your app service
3. Go to "Settings"
4. Scroll to "Domains"
5. Click "Add Custom Domain"
6. Enter your domain (e.g., hrflow.com)

### Step 3: Update DNS

In your domain provider's DNS settings, add:

```
Type: CNAME
Name: @ (or www)
Value: <railway-provided-value>
```

Wait 24 hours for DNS to propagate.

---

## 📊 Monitor Your App

### View Logs
1. Click your app service
2. Go to "Logs"
3. See real-time logs

### Monitor Metrics
1. Go to "Metrics"
2. View CPU, Memory, Network usage
3. Set up alerts

### View Deployments
1. Go to "Deployments"
2. See deployment history
3. Rollback if needed

---

## 🔄 Update Your App

Railway auto-deploys when you push to GitHub!

```bash
# Make changes locally
cd /Users/AL07041/CascadeProjects/hr-saas
git add .
git commit -m "Your changes"
git push origin main

# Railway automatically deploys!
# Watch in Railway dashboard
```

---

## 💰 Pricing

| Plan | Cost | Best For |
|------|------|----------|
| **Free** | $5/month credits | Testing, small projects |
| **Pro** | Pay as you go | Production apps |
| **Team** | Custom pricing | Enterprise |

---

## 🆘 Troubleshooting

### App won't start
- Check logs for errors
- Verify environment variables
- Check database connection
- Ensure schema is initialized

### Database connection error
```bash
# Verify DATABASE_URL
echo $DATABASE_URL

# Test connection
psql $DATABASE_URL -c "SELECT 1"
```

### Build fails
- Check build logs
- Verify package.json is correct
- Ensure all dependencies are listed
- Check Node.js version compatibility

### Port issues
- Railway assigns PORT automatically
- Don't hardcode port 5000
- Use `process.env.PORT || 5000`

---

## 📞 Railway Support

- **Docs**: https://docs.railway.app
- **Discord**: https://discord.gg/railway
- **Status**: https://status.railway.app

---

## 🎉 You're Live!

Once deployed on Railway, your HRFlow is:
- ✅ Live on the internet
- ✅ Accessible 24/7
- ✅ Auto-scaling
- ✅ With PostgreSQL database
- ✅ Ready to accept clients!

---

## 🚀 Next Steps

1. ✅ Deploy to Railway
2. Test all features
3. Add custom domain
4. Set up monitoring
5. Start selling to clients!

**Congratulations! Your HR SaaS is now in production! 🎊**
