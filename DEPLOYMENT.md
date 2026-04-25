# HRFlow - Deployment Guide

Complete guide to deploy HRFlow to production on various platforms.

## 📋 Prerequisites

Before deploying, ensure you have:
- Node.js v14+ installed
- PostgreSQL database
- Git account (GitHub, GitLab, or Bitbucket)
- Cloud platform account (AWS, Heroku, DigitalOcean, etc.)

---

## 🚀 Option 1: Deploy to Heroku (Easiest)

### Step 1: Install Heroku CLI
```bash
# macOS
brew install heroku/brew/heroku

# Windows/Linux
# Download from https://devcenter.heroku.com/articles/heroku-cli
```

### Step 2: Login to Heroku
```bash
heroku login
```

### Step 3: Create Heroku App
```bash
cd /Users/AL07041/CascadeProjects/hr-saas
heroku create your-app-name
```

### Step 4: Add PostgreSQL Database
```bash
heroku addons:create heroku-postgresql:hobby-dev
```

### Step 5: Set Environment Variables
```bash
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your-super-secret-key-change-this
heroku config:set DATABASE_URL=<automatically-set-by-heroku>
heroku config:set CLIENT_URL=https://your-app-name.herokuapp.com
```

### Step 6: Create Procfile
Create a file named `Procfile` in the root directory:
```
web: node server/index.js
release: psql $DATABASE_URL < server/schema.sql
```

### Step 7: Deploy
```bash
git push heroku main
```

### Step 8: Initialize Database
```bash
heroku run psql $DATABASE_URL < server/schema.sql
```

### Step 9: Access Your App
```
https://your-app-name.herokuapp.com
```

---

## 🚀 Option 2: Deploy to AWS (Recommended for Production)

### Step 1: Create EC2 Instance
1. Go to AWS Console → EC2
2. Launch new instance
3. Select Ubuntu 20.04 LTS
4. Choose t2.micro (free tier eligible)
5. Configure security groups:
   - Allow HTTP (80)
   - Allow HTTPS (443)
   - Allow SSH (22)

### Step 2: Connect to Instance
```bash
ssh -i your-key.pem ubuntu@your-instance-ip
```

### Step 3: Install Dependencies
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Install Nginx (reverse proxy)
sudo apt install -y nginx

# Install PM2 (process manager)
sudo npm install -g pm2
```

### Step 4: Clone Repository
```bash
cd /home/ubuntu
git clone https://github.com/your-username/hr-saas.git
cd hr-saas
npm install
cd client && npm install && npm run build && cd ..
```

### Step 5: Setup PostgreSQL
```bash
sudo -u postgres psql
CREATE DATABASE hr_saas;
\q

psql -U postgres -d hr_saas < server/schema.sql
```

### Step 6: Create .env File
```bash
nano .env
```

Add:
```
DATABASE_URL=postgresql://postgres:password@localhost:5432/hr_saas
JWT_SECRET=your-super-secret-key-change-this
NODE_ENV=production
PORT=5000
CLIENT_URL=https://your-domain.com
```

### Step 7: Start Application with PM2
```bash
pm2 start server/index.js --name "hrflow"
pm2 startup
pm2 save
```

### Step 8: Configure Nginx
```bash
sudo nano /etc/nginx/sites-available/default
```

Replace with:
```nginx
server {
    listen 80 default_server;
    listen [::]:80 default_server;

    server_name your-domain.com www.your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Step 9: Enable Nginx
```bash
sudo nginx -t
sudo systemctl restart nginx
```

### Step 10: Setup SSL with Let's Encrypt
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

---

## 🚀 Option 3: Deploy to DigitalOcean

### Step 1: Create Droplet
1. Go to DigitalOcean Console
2. Create new Droplet
3. Select Ubuntu 20.04
4. Choose $5/month plan
5. Add SSH key

### Step 2: Connect & Setup
```bash
ssh root@your-droplet-ip

# Follow same steps as AWS Option 2 above
```

---

## 🚀 Option 4: Deploy to Render

### Step 1: Connect GitHub
1. Go to https://render.com
2. Sign up with GitHub
3. Connect your repository

### Step 2: Create Web Service
1. Click "New +" → "Web Service"
2. Select your GitHub repository
3. Configure:
   - **Name**: hrflow
   - **Environment**: Node
   - **Build Command**: `npm install && cd client && npm install && npm run build && cd ..`
   - **Start Command**: `node server/index.js`

### Step 3: Add Environment Variables
```
NODE_ENV=production
JWT_SECRET=your-super-secret-key
DATABASE_URL=postgresql://...
CLIENT_URL=https://your-app.onrender.com
```

### Step 4: Create PostgreSQL Database
1. Click "New +" → "PostgreSQL"
2. Configure database
3. Copy connection string to DATABASE_URL

### Step 5: Deploy
- Render automatically deploys on git push

---

## 📊 Production Checklist

Before going live, ensure:

✅ **Security**
- [ ] Change JWT_SECRET to a strong random key
- [ ] Enable HTTPS/SSL
- [ ] Set NODE_ENV=production
- [ ] Configure CORS properly
- [ ] Use environment variables for sensitive data

✅ **Database**
- [ ] Backup database regularly
- [ ] Enable automated backups
- [ ] Test database recovery

✅ **Performance**
- [ ] Enable caching
- [ ] Optimize images
- [ ] Minify CSS/JS
- [ ] Use CDN for static files

✅ **Monitoring**
- [ ] Setup error tracking (Sentry)
- [ ] Monitor uptime
- [ ] Setup alerts
- [ ] Check logs regularly

✅ **Maintenance**
- [ ] Keep dependencies updated
- [ ] Monitor security vulnerabilities
- [ ] Regular backups
- [ ] Document deployment process

---

## 🔧 Useful Commands

### View Logs
```bash
# Heroku
heroku logs --tail

# AWS/DigitalOcean
pm2 logs

# Render
# View in dashboard
```

### Restart Application
```bash
# Heroku
heroku restart

# AWS/DigitalOcean
pm2 restart hrflow

# Render
# Automatic on git push
```

### Update Application
```bash
# Pull latest code
git pull origin main

# Install dependencies
npm install
cd client && npm install && npm run build && cd ..

# Restart
pm2 restart hrflow
```

---

## 💰 Estimated Costs

| Platform | Cost/Month | Best For |
|----------|-----------|----------|
| Heroku | $7-50 | Small projects, quick deployment |
| AWS | $5-100+ | Production, scalability |
| DigitalOcean | $5-100+ | Developers, good value |
| Render | $7-100+ | Easy deployment, free tier |

---

## 🆘 Troubleshooting

### Database Connection Error
```bash
# Check DATABASE_URL is correct
echo $DATABASE_URL

# Test connection
psql $DATABASE_URL -c "SELECT 1"
```

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### Build Fails
```bash
# Clear cache and rebuild
rm -rf node_modules package-lock.json
npm install
npm run build
```

### CORS Errors
- Check CLIENT_URL environment variable
- Ensure frontend and backend URLs match

---

## 📞 Support

For deployment issues:
1. Check logs first
2. Verify environment variables
3. Test database connection
4. Check firewall/security groups
5. Review error messages carefully

---

## 🎉 You're Live!

Once deployed, your HRFlow is ready to:
- Accept real clients
- Process real payroll
- Generate revenue
- Scale globally

**Congratulations on launching your HR SaaS! 🚀**
