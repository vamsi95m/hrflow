# Quick Start Guide

Get your HR SaaS application running in 5 minutes!

## Prerequisites
- Node.js installed
- PostgreSQL installed and running
- Git (optional)

## Step 1: Setup Database

```bash
# Create database
createdb hr_saas

# Initialize schema
psql -U your_username -d hr_saas -f server/schema.sql
```

## Step 2: Configure Environment

```bash
# Copy example env file
cp .env.example .env

# Edit .env with your database credentials
# DATABASE_URL=postgresql://your_user:your_password@localhost:5432/hr_saas
# JWT_SECRET=your_secret_key_here
```

## Step 3: Install Dependencies

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

## Step 4: Start the Application

```bash
# From project root, start both servers
npm run dev
```

This will start:
- Backend: http://localhost:5000
- Frontend: http://localhost:3000

## Step 5: Access the Application

1. Open http://localhost:3000 in your browser
2. Click "Register" to create a new account
3. Fill in your company details
4. Create your first admin account
5. You're ready to go!

## First Steps

### 1. Add Your First Employee
- Go to Employees → Add Employee
- Fill in the required fields
- Save

### 2. Mark Attendance
- Go to Attendance → Mark Attendance
- Select employee and date
- Mark as Present/Absent/Half Day/Leave
- Save

### 3. Generate Payroll
- Go to Payroll → Generate Payroll
- Select month and year
- Click "Generate Payroll"
- Review and approve

### 4. Manage EPF & ESI
- Go to EPF/ESI sections
- Click "Generate" for the month
- Approve records

## Troubleshooting

### Port 3000 or 5000 already in use?
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### Database connection failed?
- Check PostgreSQL is running: `psql -U postgres`
- Verify DATABASE_URL in .env
- Ensure database exists: `psql -l`

### Blank page on frontend?
- Check browser console for errors
- Ensure backend is running on port 5000
- Clear browser cache and refresh

## Default Test Credentials

After registration, you can use your credentials to login.

## Next Steps

- Read the full [README.md](./README.md)
- Explore all features
- Customize for your clients
- Deploy to production

## Support

For issues or questions, check the README.md for detailed documentation.

Happy HR Management! 🎉
