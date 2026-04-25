const express = require('express');
const pool = require('../db');
const { authenticateToken, tenantMiddleware } = require('../middleware/auth');

const router = express.Router();

router.use(authenticateToken, tenantMiddleware);

router.get('/profile', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM tenants WHERE id = $1',
      [req.tenant_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Tenant not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching tenant profile:', error);
    res.status(500).json({ error: 'Failed to fetch tenant profile' });
  }
});

router.put('/profile', async (req, res) => {
  try {
    const {
      company_name,
      industry,
      employees_count,
      phone,
      address,
      city,
      state,
      pincode,
      gst_number,
      pan_number,
    } = req.body;

    const result = await pool.query(
      `UPDATE tenants SET
        company_name = COALESCE($1, company_name),
        industry = COALESCE($2, industry),
        employees_count = COALESCE($3, employees_count),
        phone = COALESCE($4, phone),
        address = COALESCE($5, address),
        city = COALESCE($6, city),
        state = COALESCE($7, state),
        pincode = COALESCE($8, pincode),
        gst_number = COALESCE($9, gst_number),
        pan_number = COALESCE($10, pan_number),
        updated_at = CURRENT_TIMESTAMP
       WHERE id = $11
       RETURNING *`,
      [
        company_name,
        industry,
        employees_count,
        phone,
        address,
        city,
        state,
        pincode,
        gst_number,
        pan_number,
        req.tenant_id,
      ]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating tenant profile:', error);
    res.status(500).json({ error: 'Failed to update tenant profile' });
  }
});

router.get('/dashboard', async (req, res) => {
  try {
    const employeeCount = await pool.query(
      'SELECT COUNT(*) as count FROM employees WHERE tenant_id = $1 AND is_active = true',
      [req.tenant_id]
    );

    const attendanceToday = await pool.query(
      `SELECT COUNT(*) as count FROM attendance
       WHERE tenant_id = $1 AND attendance_date = CURRENT_DATE AND status = 'present'`,
      [req.tenant_id]
    );

    const pendingPayroll = await pool.query(
      `SELECT COUNT(*) as count FROM payroll
       WHERE tenant_id = $1 AND status = 'draft'`,
      [req.tenant_id]
    );

    const pendingEPF = await pool.query(
      `SELECT COUNT(*) as count FROM epf_records
       WHERE tenant_id = $1 AND status = 'pending'`,
      [req.tenant_id]
    );

    const pendingESI = await pool.query(
      `SELECT COUNT(*) as count FROM esi_records
       WHERE tenant_id = $1 AND status = 'pending'`,
      [req.tenant_id]
    );

    res.json({
      total_employees: parseInt(employeeCount.rows[0].count),
      attendance_today: parseInt(attendanceToday.rows[0].count),
      pending_payroll: parseInt(pendingPayroll.rows[0].count),
      pending_epf: parseInt(pendingEPF.rows[0].count),
      pending_esi: parseInt(pendingESI.rows[0].count),
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard data' });
  }
});

module.exports = router;
