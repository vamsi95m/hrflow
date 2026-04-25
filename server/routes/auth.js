const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const pool = require('../db');

const router = express.Router();

router.post('/register-tenant', async (req, res) => {
  try {
    const { email, password, company_name, first_name, last_name, phone } = req.body;

    if (!email || !password || !company_name) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const existingTenant = await pool.query(
      'SELECT * FROM tenants WHERE email = $1',
      [email]
    );

    if (existingTenant.rows.length > 0) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const tenantId = uuidv4();
    const passwordHash = await bcrypt.hash(password, 10);
    const userId = uuidv4();

    await pool.query('BEGIN');

    await pool.query(
      'INSERT INTO tenants (id, name, email, company_name, phone) VALUES ($1, $2, $3, $4, $5)',
      [tenantId, `${first_name} ${last_name}`, email, company_name, phone]
    );

    await pool.query(
      'INSERT INTO users (id, tenant_id, email, password_hash, first_name, last_name, role) VALUES ($1, $2, $3, $4, $5, $6, $7)',
      [userId, tenantId, email, passwordHash, first_name, last_name, 'admin']
    );

    await pool.query('COMMIT');

    const token = jwt.sign(
      { user_id: userId, tenant_id: tenantId, email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Tenant registered successfully',
      token,
      tenant_id: tenantId,
      user_id: userId,
    });
  } catch (error) {
    await pool.query('ROLLBACK');
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const result = await pool.query(
      'SELECT u.*, t.id as tenant_id FROM users u JOIN tenants t ON u.tenant_id = t.id WHERE u.email = $1',
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = result.rows[0];
    const passwordMatch = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { user_id: user.id, tenant_id: user.tenant_id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        tenant_id: user.tenant_id,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

module.exports = router;
