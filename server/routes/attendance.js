const express = require('express');
const { v4: uuidv4 } = require('uuid');
const pool = require('../db');
const { authenticateToken, tenantMiddleware } = require('../middleware/auth');

const router = express.Router();

router.use(authenticateToken, tenantMiddleware);

router.get('/', async (req, res) => {
  try {
    const { employee_id, month, year } = req.query;
    let query = 'SELECT * FROM attendance WHERE tenant_id = $1';
    const params = [req.tenant_id];
    let paramCount = 2;

    if (employee_id) {
      query += ` AND employee_id = $${paramCount}`;
      params.push(employee_id);
      paramCount++;
    }

    if (month && year) {
      query += ` AND EXTRACT(MONTH FROM attendance_date) = $${paramCount} AND EXTRACT(YEAR FROM attendance_date) = $${paramCount + 1}`;
      params.push(month, year);
    }

    query += ' ORDER BY attendance_date DESC';

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching attendance:', error);
    res.status(500).json({ error: 'Failed to fetch attendance' });
  }
});

router.post('/', async (req, res) => {
  try {
    const {
      employee_id,
      attendance_date,
      status,
      check_in_time,
      check_out_time,
      working_hours,
      notes,
    } = req.body;

    if (!employee_id || !attendance_date || !status) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const id = uuidv4();
    const result = await pool.query(
      `INSERT INTO attendance (
        id, tenant_id, employee_id, attendance_date, status,
        check_in_time, check_out_time, working_hours, notes
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *`,
      [id, req.tenant_id, employee_id, attendance_date, status, check_in_time, check_out_time, working_hours, notes]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating attendance:', error);
    if (error.code === '23505') {
      return res.status(400).json({ error: 'Attendance already exists for this date' });
    }
    res.status(500).json({ error: 'Failed to create attendance' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status, check_in_time, check_out_time, working_hours, notes } = req.body;

    const result = await pool.query(
      `UPDATE attendance SET
        status = COALESCE($1, status),
        check_in_time = COALESCE($2, check_in_time),
        check_out_time = COALESCE($3, check_out_time),
        working_hours = COALESCE($4, working_hours),
        notes = COALESCE($5, notes),
        updated_at = CURRENT_TIMESTAMP
       WHERE id = $6 AND tenant_id = $7
       RETURNING *`,
      [status, check_in_time, check_out_time, working_hours, notes, id, req.tenant_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Attendance record not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating attendance:', error);
    res.status(500).json({ error: 'Failed to update attendance' });
  }
});

module.exports = router;
