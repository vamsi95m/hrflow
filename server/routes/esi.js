const express = require('express');
const { v4: uuidv4 } = require('uuid');
const pool = require('../db');
const { authenticateToken, tenantMiddleware } = require('../middleware/auth');

const router = express.Router();

router.use(authenticateToken, tenantMiddleware);

router.get('/', async (req, res) => {
  try {
    const { employee_id, month, year } = req.query;
    let query = 'SELECT e.*, emp.first_name, emp.last_name, emp.employee_id FROM esi_records e JOIN employees emp ON e.employee_id = emp.id WHERE e.tenant_id = $1';
    const params = [req.tenant_id];
    let paramCount = 2;

    if (employee_id) {
      query += ` AND e.employee_id = $${paramCount}`;
      params.push(employee_id);
      paramCount++;
    }

    if (month && year) {
      query += ` AND e.month = $${paramCount} AND e.year = $${paramCount + 1}`;
      params.push(month, year);
    }

    query += ' ORDER BY e.year DESC, e.month DESC';

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching ESI records:', error);
    res.status(500).json({ error: 'Failed to fetch ESI records' });
  }
});

router.post('/generate', async (req, res) => {
  try {
    const { month, year } = req.body;

    if (!month || !year) {
      return res.status(400).json({ error: 'Month and year are required' });
    }

    const payrollResult = await pool.query(
      `SELECT p.*, e.id as employee_id FROM payroll p
       JOIN employees e ON p.employee_id = e.id
       WHERE p.tenant_id = $1 AND p.month = $2 AND p.year = $3
       AND e.esi_eligible = true AND p.gross_salary <= 21000`,
      [req.tenant_id, month, year]
    );

    const payrolls = payrollResult.rows;
    const generatedESI = [];

    for (const payroll of payrolls) {
      const employeeContribution = payroll.esi_contribution;
      const employerContribution = payroll.gross_salary * 0.0325;
      const totalContribution = employeeContribution + employerContribution;

      const id = uuidv4();
      const result = await pool.query(
        `INSERT INTO esi_records (
          id, tenant_id, employee_id, month, year,
          employee_contribution, employer_contribution, total_contribution, status
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        ON CONFLICT (tenant_id, employee_id, month, year) DO UPDATE SET
          employee_contribution = $6, employer_contribution = $7,
          total_contribution = $8, updated_at = CURRENT_TIMESTAMP
        RETURNING *`,
        [
          id, req.tenant_id, payroll.employee_id, month, year,
          employeeContribution, employerContribution, totalContribution, 'pending'
        ]
      );

      generatedESI.push(result.rows[0]);
    }

    res.status(201).json({
      message: `ESI records generated for ${generatedESI.length} employees`,
      esi_records: generatedESI,
    });
  } catch (error) {
    console.error('Error generating ESI records:', error);
    res.status(500).json({ error: 'Failed to generate ESI records' });
  }
});

router.put('/:id/approve', async (req, res) => {
  try {
    const result = await pool.query(
      'UPDATE esi_records SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 AND tenant_id = $3 RETURNING *',
      ['approved', req.params.id, req.tenant_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'ESI record not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error approving ESI record:', error);
    res.status(500).json({ error: 'Failed to approve ESI record' });
  }
});

module.exports = router;
