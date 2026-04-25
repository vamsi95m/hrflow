# HRFlow - Smart HR Management System

A comprehensive B2B SaaS application for managing Indian payroll, attendance, EPF, and ESI for multiple clients. Built by Charitha HR Solutions.

## Features

### 🏢 Multi-Tenant Architecture
- Complete tenant isolation
- Separate databases per tenant
- Secure authentication and authorization

### 👥 Employee Management
- Add, edit, and manage employee information
- Store personal, professional, and banking details
- Track Aadhar, PAN, EPF, and ESI numbers
- Employee status management

### 📅 Attendance Management
- Daily attendance tracking
- Check-in/check-out time recording
- Support for Present, Absent, Half Day, and Leave statuses
- Monthly attendance reports

### 💰 Payroll Management
- Automated salary calculations
- Support for:
  - Basic Salary
  - Dearness Allowance (DA)
  - House Rent Allowance (HRA)
  - Other allowances
- Deduction calculations:
  - EPF contributions
  - ESI contributions
  - Professional Tax
  - Income Tax
- Draft and approval workflow
- Monthly payroll generation

### 🏦 EPF Management (Employee Provident Fund)
- Automatic EPF calculation (12% employee + 12% employer)
- Balance tracking
- Monthly EPF record generation
- Approval workflow

### 🛡️ ESI Management (Employee State Insurance)
- ESI calculation for eligible employees (salary ≤ ₹21,000)
- Employee and employer contribution tracking
- Monthly ESI record generation
- Approval workflow

### 📊 Dashboard
- Real-time statistics
- Pending payroll, EPF, and ESI counts
- Attendance overview
- Quick action links

## Tech Stack

### Backend
- **Node.js** with Express.js
- **PostgreSQL** for data storage
- **JWT** for authentication
- **bcryptjs** for password hashing

### Frontend
- **React 18**
- **React Router** for navigation
- **Axios** for API calls
- **Lucide React** for icons
- **CSS3** for styling

## Installation

### Prerequisites
- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the project root:
```bash
cd /Users/AL07041/CascadeProjects/hr-saas
```

2. Install dependencies:
```bash
npm install
```

3. Create a PostgreSQL database:
```bash
createdb hr_saas
```

4. Set up environment variables:
```bash
cp .env.example .env
```

5. Update `.env` with your database credentials:
```
DATABASE_URL=postgresql://user:password@localhost:5432/hr_saas
JWT_SECRET=your_secure_jwt_secret_key
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:3000
```

6. Initialize the database schema:
```bash
psql -U your_user -d hr_saas -f server/schema.sql
```

7. Start the backend server:
```bash
npm run server
```

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:3000`

## Running Both Servers

From the project root, run:
```bash
npm run dev
```

This will start both the backend (port 5000) and frontend (port 3000) concurrently.

## Database Schema

### Tables
- **tenants** - Client company information
- **users** - Admin users for each tenant
- **employees** - Employee records
- **attendance** - Daily attendance records
- **payroll** - Monthly payroll records
- **epf_records** - EPF contribution records
- **esi_records** - ESI contribution records

## API Endpoints

### Authentication
- `POST /api/auth/register-tenant` - Register new tenant
- `POST /api/auth/login` - Login user

### Employees
- `GET /api/employees` - Get all employees
- `POST /api/employees` - Create new employee
- `GET /api/employees/:id` - Get employee details
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Deactivate employee

### Attendance
- `GET /api/attendance` - Get attendance records
- `POST /api/attendance` - Create attendance record
- `PUT /api/attendance/:id` - Update attendance record

### Payroll
- `GET /api/payroll` - Get payroll records
- `POST /api/payroll/generate` - Generate monthly payroll
- `PUT /api/payroll/:id/approve` - Approve payroll

### EPF
- `GET /api/epf` - Get EPF records
- `POST /api/epf/generate` - Generate EPF records
- `PUT /api/epf/:id/approve` - Approve EPF record

### ESI
- `GET /api/esi` - Get ESI records
- `POST /api/esi/generate` - Generate ESI records
- `PUT /api/esi/:id/approve` - Approve ESI record

### Tenants
- `GET /api/tenants/profile` - Get tenant profile
- `PUT /api/tenants/profile` - Update tenant profile
- `GET /api/tenants/dashboard` - Get dashboard statistics

## Usage Guide

### 1. Register Your Company
- Go to the registration page
- Enter your company details
- Create an admin account
- You'll be redirected to the dashboard

### 2. Add Employees
- Navigate to the Employees section
- Click "Add Employee"
- Fill in employee details including:
  - Personal information
  - Banking details
  - EPF/ESI eligibility
  - Salary information
- Save the employee

### 3. Mark Attendance
- Go to Attendance section
- Select employee and date
- Mark status (Present, Absent, Half Day, Leave)
- Optionally record check-in/out times
- Save attendance

### 4. Generate Payroll
- Navigate to Payroll section
- Select month and year
- Click "Generate Payroll"
- System will calculate:
  - Gross salary based on attendance
  - All deductions (EPF, ESI, Tax)
  - Net salary
- Review and approve payroll

### 5. Manage EPF
- Go to EPF section
- Click "Generate EPF"
- System calculates contributions
- Approve EPF records

### 6. Manage ESI
- Go to ESI section
- Click "Generate ESI"
- System calculates contributions for eligible employees
- Approve ESI records

## Payroll Calculation Details

### Gross Salary Calculation
```
Basic Salary = Employee's monthly salary
Dearness Allowance (DA) = Basic × 8%
House Rent Allowance (HRA) = Basic × 10%
Gross Salary = Basic + DA + HRA
```

### Deductions
```
EPF = Gross × 12% (if eligible)
ESI = Gross × 0.75% (if salary ≤ ₹21,000 and eligible)
Professional Tax = Based on salary slabs
Income Tax = Based on annual salary
```

### Net Salary
```
Net Salary = Gross Salary - Total Deductions
```

## Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Tenant isolation at database level
- CORS protection
- Input validation
- SQL injection prevention through parameterized queries

## Deployment

### Production Checklist
- [ ] Update environment variables
- [ ] Set `NODE_ENV=production`
- [ ] Use strong JWT secret
- [ ] Configure database backups
- [ ] Set up SSL/TLS
- [ ] Enable CORS for production domain
- [ ] Set up monitoring and logging

### Deployment Options
- Heroku
- AWS (EC2, RDS)
- DigitalOcean
- Azure
- Google Cloud Platform

## Support for Multiple Clients

The system is designed to serve multiple clients (B2B):

1. **Client Registration**: Each client registers separately
2. **Data Isolation**: Each client's data is completely isolated
3. **Scalability**: Can handle 10+ clients with ease
4. **Customization**: Each client can customize their settings

## Future Enhancements

- [ ] Mobile app for attendance marking
- [ ] Email notifications for payroll
- [ ] PDF report generation
- [ ] Advanced analytics and reporting
- [ ] Integration with bank APIs
- [ ] Biometric attendance integration
- [ ] Leave management system
- [ ] Performance management module
- [ ] Multi-language support
- [ ] Advanced role-based access control

## Troubleshooting

### Database Connection Error
- Ensure PostgreSQL is running
- Check DATABASE_URL in .env
- Verify database exists

### Port Already in Use
- Change PORT in .env (backend)
- Change port in package.json (frontend)

### CORS Errors
- Ensure CLIENT_URL is correct in .env
- Check that frontend is running on correct port

## License

This project is proprietary and intended for B2B use.

## Contact & Support

For support or inquiries, please contact the development team.

---

**Version**: 1.0.0  
**Last Updated**: 2024
