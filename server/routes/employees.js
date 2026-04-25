const express = require('express');
const { v4: uuidv4 } = require('uuid');
const pool = require('../db');
const { authenticateToken, tenantMiddleware } = require('../middleware/auth');

const router = express.Router();

router.use(authenticateToken, tenantMiddleware);

router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM employees WHERE tenant_id = $1 ORDER BY created_at DESC',
      [req.tenant_id]
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching employees:', error);
    res.status(500).json({ error: 'Failed to fetch employees' });
  }
});

router.post('/', async (req, res) => {
  try {
    const {
      employee_id,
      first_name,
      last_name,
      email,
      phone,
      date_of_birth,
      gender,
      address,
      city,
      state,
      pincode,
      aadhar_number,
      pan_number,
      bank_account_number,
      bank_name,
      ifsc_code,
      date_of_joining,
      designation,
      department,
      salary,
      epf_eligible,
      esi_eligible,
      epf_number,
      esi_number,
    } = req.body;

    if (!employee_id || !first_name || !last_name || !date_of_joining) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const id = uuidv4();
    const result = await pool.query(
      `INSERT INTO employees (
        id, tenant_id, employee_id, first_name, last_name, email, phone,
        date_of_birth, gender, address, city, state, pincode,
        aadhar_number, pan_number, bank_account_number, bank_name, ifsc_code,
        date_of_joining, designation, department, salary,
        epf_eligible, esi_eligible, epf_number, esi_number
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23, $24, $25, $26)
      RETURNING *`,
      [
        id, req.tenant_id, employee_id, first_name, last_name, email, phone,
        date_of_birth, gender, address, city, state, pincode,
        aadhar_number, pan_number, bank_account_number, bank_name, ifsc_code,
        date_of_joining, designation, department, salary,
        epf_eligible, esi_eligible, epf_number, esi_number,
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating employee:', error);
    res.status(500).json({ error: 'Failed to create employee' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM employees WHERE id = $1 AND tenant_id = $2',
      [req.params.id, req.tenant_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching employee:', error);
    res.status(500).json({ error: 'Failed to fetch employee' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const allowedFields = [
      'first_name', 'last_name', 'email', 'phone', 'date_of_birth',
      'gender', 'address', 'city', 'state', 'pincode',
      'aadhar_number', 'pan_number', 'bank_account_number', 'bank_name',
      'ifsc_code', 'designation', 'department', 'salary',
      'epf_eligible', 'esi_eligible', 'epf_number', 'esi_number'
    ];

    const updateFields = [];
    const updateValues = [];
    let paramCount = 1;

    for (const [key, value] of Object.entries(updates)) {
      if (allowedFields.includes(key)) {
        updateFields.push(`${key} = $${paramCount}`);
        updateValues.push(value);
        paramCount++;
      }
    }

    if (updateFields.length === 0) {
      return res.status(400).json({ error: 'No valid fields to update' });
    }

    updateValues.push(id, req.tenant_id);

    const result = await pool.query(
      `UPDATE employees SET ${updateFields.join(', ')}, updated_at = CURRENT_TIMESTAMP
       WHERE id = $${paramCount} AND tenant_id = $${paramCount + 1}
       RETURNING *`,
      updateValues
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating employee:', error);
    res.status(500).json({ error: 'Failed to update employee' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'UPDATE employees SET is_active = false WHERE id = $1 AND tenant_id = $2 RETURNING *',
      [req.params.id, req.tenant_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    res.json({ message: 'Employee deactivated successfully' });
  } catch (error) {
    console.error('Error deleting employee:', error);
    res.status(500).json({ error: 'Failed to delete employee' });
  }
});

module.exports = router;
