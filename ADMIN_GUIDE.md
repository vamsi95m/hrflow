# Super Admin Portal Guide

## Admin Login Credentials

**Email:** `admin@hrsaas.com`  
**Password:** `admin123`

## Accessing Admin Portal

1. Go to: `http://localhost:3000/admin/login`
2. Enter the credentials above
3. You'll be redirected to the Admin Dashboard

## Admin Features

### 1. Dashboard Overview
- **Total Clients:** View all registered tenants
- **Total Employees:** Count of all employees across all clients
- **Total Payroll:** Sum of all payroll disbursed
- **Total EPF:** Sum of all EPF contributions
- **Recent Clients:** Latest 5 registered clients

### 2. Client Management
- View all registered clients/tenants
- See client details:
  - Company name
  - Contact person
  - Email and phone
  - Location (city, state)
  - Registration date
  - GST and PAN numbers
- Delete clients (with confirmation)

### 3. Client Details
Click the eye icon on any client to view:
- Complete company information
- Contact details
- Address and location
- Tax information
- Registration date

### 4. Analytics
View system-wide analytics:
- Total number of clients
- Total employees across all clients
- Total payroll amount
- Total EPF contributions
- Total ESI contributions

## Admin Routes

| Route | Purpose |
|-------|---------|
| `/admin/login` | Admin login page |
| `/admin/dashboard` | Admin dashboard with analytics |

## API Endpoints (Admin Only)

All admin endpoints require the admin token in the Authorization header.

### Authentication
- `POST /api/admin/login` - Admin login

### Tenants
- `GET /api/admin/tenants` - Get all tenants
- `GET /api/admin/tenants/:id` - Get tenant details
- `DELETE /api/admin/tenants/:id` - Delete tenant

### Analytics
- `GET /api/admin/analytics` - Get system analytics

### Tenant Data
- `GET /api/admin/tenants/:id/employees` - Get tenant's employees
- `GET /api/admin/tenants/:id/payroll` - Get tenant's payroll records

## Security Notes

⚠️ **Important:**
- The default admin password should be changed in production
- Store the JWT_SECRET securely in environment variables
- Use HTTPS in production
- Implement rate limiting for login attempts
- Add audit logging for admin actions

## Changing Admin Password

To change the admin password:

1. Edit `/server/routes/admin.js`
2. Update the `ADMIN_PASSWORD_HASH` with a new bcrypt hash
3. Generate hash using:
   ```bash
   node -e "require('bcryptjs').hash('your_new_password', 10, (err, hash) => console.log(hash))"
   ```

## Multi-Tenant Data Isolation

The admin portal can view all client data while maintaining complete isolation:
- Each client's data is filtered by `tenant_id`
- Employees, payroll, and records are tenant-specific
- No cross-tenant data leakage

## Monitoring & Maintenance

As an admin, you can:
- Monitor client adoption and growth
- Track total payroll disbursements
- View EPF and ESI contributions
- Identify inactive clients
- Manage client accounts

## Support

For issues or feature requests, refer to the main README.md file.
