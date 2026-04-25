const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db');

const router = express.Router();

const ADMIN_EMAIL = 'admin@hrsaas.com';
const ADMIN_PASSWORD = 'admin123';

const authenticateAdmin = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    if (user.role !== 'super_admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    req.user = user;
    next();
  });
};

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { email, role: 'super_admin' },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Admin login successful',
      token,
      admin: {
        email,
        role: 'super_admin',
      },
    });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

router.get('/tenants', authenticateAdmin, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, email, company_name, industry, employees_count, phone, city, state, created_at FROM tenants ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching tenants:', error);
    res.status(500).json({ error: 'Failed to fetch tenants' });
  }
});

router.get('/tenants/:id', authenticateAdmin, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM tenants WHERE id = $1',
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Tenant not found' });
    }

    const tenant = result.rows[0];

    const employeeCount = await pool.query(
      'SELECT COUNT(*) as count FROM employees WHERE tenant_id = $1 AND is_active = true',
      [tenant.id]
    );

    const payrollCount = await pool.query(
      'SELECT COUNT(*) as count FROM payroll WHERE tenant_id = $1',
      [tenant.id]
    );

    const epfCount = await pool.query(
      'SELECT COUNT(*) as count FROM epf_records WHERE tenant_id = $1',
      [tenant.id]
    );

    res.json({
      ...tenant,
      total_employees: parseInt(employeeCount.rows[0].count),
      total_payroll_records: parseInt(payrollCount.rows[0].count),
      total_epf_records: parseInt(epfCount.rows[0].count),
    });
  } catch (error) {
    console.error('Error fetching tenant:', error);
    res.status(500).json({ error: 'Failed to fetch tenant' });
  }
});

router.get('/analytics', authenticateAdmin, async (req, res) => {
  try {
    const totalTenants = await pool.query('SELECT COUNT(*) as count FROM tenants');
    const totalEmployees = await pool.query('SELECT COUNT(*) as count FROM employees WHERE is_active = true');
    const totalPayroll = await pool.query('SELECT SUM(net_salary) as total FROM payroll');
    const totalEPF = await pool.query('SELECT SUM(total_contribution) as total FROM epf_records');
    const totalESI = await pool.query('SELECT SUM(total_contribution) as total FROM esi_records');

    const recentTenants = await pool.query(
      'SELECT id, name, company_name, created_at FROM tenants ORDER BY created_at DESC LIMIT 5'
    );

    res.json({
      total_tenants: parseInt(totalTenants.rows[0].count),
      total_employees: parseInt(totalEmployees.rows[0].count),
      total_payroll: parseFloat(totalPayroll.rows[0].total) || 0,
      total_epf: parseFloat(totalEPF.rows[0].total) || 0,
      total_esi: parseFloat(totalESI.rows[0].total) || 0,
      recent_tenants: recentTenants.rows,
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

router.get('/tenants/:id/employees', authenticateAdmin, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, employee_id, first_name, last_name, email, designation, department, salary, created_at FROM employees WHERE tenant_id = $1 AND is_active = true ORDER BY created_at DESC',
      [req.params.id]
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching employees:', error);
    res.status(500).json({ error: 'Failed to fetch employees' });
  }
});

router.get('/tenants/:id/payroll', authenticateAdmin, async (req, res) => {
  try {
    const { month, year } = req.query;
    let query = 'SELECT p.*, e.first_name, e.last_name FROM payroll p JOIN employees e ON p.employee_id = e.id WHERE p.tenant_id = $1';
    const params = [req.params.id];
    let paramCount = 2;

    if (month && year) {
      query += ` AND p.month = $${paramCount} AND p.year = $${paramCount + 1}`;
      params.push(month, year);
    }

    query += ' ORDER BY p.created_at DESC LIMIT 100';

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching payroll:', error);
    res.status(500).json({ error: 'Failed to fetch payroll' });
  }
});

router.delete('/tenants/:id', authenticateAdmin, async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM tenants WHERE id = $1 RETURNING *',
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Tenant not found' });
    }

    res.json({ message: 'Tenant deleted successfully' });
  } catch (error) {
    console.error('Error deleting tenant:', error);
    res.status(500).json({ error: 'Failed to delete tenant' });
  }
});

module.exports = router;
