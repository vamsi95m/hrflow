const express = require('express');
const { v4: uuidv4 } = require('uuid');
const pool = require('../db');
const { authenticateToken, tenantMiddleware } = require('../middleware/auth');

const router = express.Router();

router.use(authenticateToken, tenantMiddleware);

const calculatePayroll = (employee, attendanceData) => {
  const basicSalary = employee.salary || 0;
  const dearness_allowance = basicSalary * 0.08;
  const house_rent_allowance = basicSalary * 0.10;
  const grossSalary = basicSalary + dearness_allowance + house_rent_allowance;

  const paidDays = attendanceData.paid_days || 30;
  const workingDays = attendanceData.working_days || 30;
  const salaryPerDay = grossSalary / workingDays;
  const actualSalary = salaryPerDay * paidDays;

  let epfContribution = 0;
  let esiContribution = 0;

  if (employee.epf_eligible) {
    epfContribution = actualSalary * 0.12;
  }

  if (employee.esi_eligible && actualSalary <= 21000) {
    esiContribution = actualSalary * 0.0175;
  }

  const professionalTax = calculateProfessionalTax(actualSalary);
  const incomeTax = calculateIncomeTax(actualSalary);

  const totalDeductions = epfContribution + esiContribution + professionalTax + incomeTax;
  const netSalary = actualSalary - totalDeductions;

  return {
    basic_salary: basicSalary,
    dearness_allowance,
    house_rent_allowance,
    other_allowances: 0,
    gross_salary: grossSalary,
    epf_contribution: epfContribution,
    esi_contribution: esiContribution,
    professional_tax: professionalTax,
    income_tax: incomeTax,
    other_deductions: 0,
    total_deductions: totalDeductions,
    net_salary: netSalary,
    working_days: workingDays,
    paid_days: paidDays,
  };
};

const calculateProfessionalTax = (salary) => {
  if (salary <= 5000) return 0;
  if (salary <= 10000) return 80;
  if (salary <= 15000) return 150;
  if (salary <= 25000) return 200;
  return 200;
};

const calculateIncomeTax = (salary) => {
  const annualSalary = salary * 12;
  if (annualSalary <= 250000) return 0;
  if (annualSalary <= 500000) return (annualSalary - 250000) * 0.05 / 12;
  if (annualSalary <= 1000000) return ((annualSalary - 500000) * 0.20 + 12500) / 12;
  return ((annualSalary - 1000000) * 0.30 + 112500) / 12;
};

router.get('/', async (req, res) => {
  try {
    const { employee_id, month, year } = req.query;
    let query = 'SELECT p.*, e.first_name, e.last_name, e.employee_id FROM payroll p JOIN employees e ON p.employee_id = e.id WHERE p.tenant_id = $1';
    const params = [req.tenant_id];
    let paramCount = 2;

    if (employee_id) {
      query += ` AND p.employee_id = $${paramCount}`;
      params.push(employee_id);
      paramCount++;
    }

    if (month && year) {
      query += ` AND p.month = $${paramCount} AND p.year = $${paramCount + 1}`;
      params.push(month, year);
      paramCount += 2;
    }

    query += ' ORDER BY p.year DESC, p.month DESC';

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching payroll:', error);
    res.status(500).json({ error: 'Failed to fetch payroll' });
  }
});

router.post('/generate', async (req, res) => {
  try {
    const { month, year, employee_ids } = req.body;

    if (!month || !year) {
      return res.status(400).json({ error: 'Month and year are required' });
    }

    let query = 'SELECT * FROM employees WHERE tenant_id = $1 AND is_active = true';
    const params = [req.tenant_id];

    if (employee_ids && employee_ids.length > 0) {
      query += ` AND id = ANY($2)`;
      params.push(employee_ids);
    }

    const employeesResult = await pool.query(query, params);
    const employees = employeesResult.rows;

    const generatedPayrolls = [];

    for (const employee of employees) {
      const attendanceResult = await pool.query(
        `SELECT
          COUNT(CASE WHEN status = 'present' THEN 1 END) as present_days,
          COUNT(CASE WHEN status IN ('present', 'half_day') THEN 1 END) as paid_days,
          COUNT(*) as total_days
        FROM attendance
        WHERE employee_id = $1 AND tenant_id = $2
        AND EXTRACT(MONTH FROM attendance_date) = $3
        AND EXTRACT(YEAR FROM attendance_date) = $4`,
        [employee.id, req.tenant_id, month, year]
      );

      const attendanceData = attendanceResult.rows[0] || {
        present_days: 0,
        paid_days: 0,
        total_days: 0,
      };

      const payrollData = calculatePayroll(employee, {
        paid_days: attendanceData.paid_days || 30,
        working_days: attendanceData.total_days || 30,
      });

      const id = uuidv4();
      const insertResult = await pool.query(
        `INSERT INTO payroll (
          id, tenant_id, employee_id, month, year,
          basic_salary, dearness_allowance, house_rent_allowance,
          other_allowances, gross_salary, epf_contribution, esi_contribution,
          professional_tax, income_tax, other_deductions, total_deductions,
          net_salary, working_days, paid_days, status
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20)
        ON CONFLICT (tenant_id, employee_id, month, year) DO UPDATE SET
          basic_salary = $6, dearness_allowance = $7, house_rent_allowance = $8,
          other_allowances = $9, gross_salary = $10, epf_contribution = $11,
          esi_contribution = $12, professional_tax = $13, income_tax = $14,
          other_deductions = $15, total_deductions = $16, net_salary = $17,
          working_days = $18, paid_days = $19, updated_at = CURRENT_TIMESTAMP
        RETURNING *`,
        [
          id, req.tenant_id, employee.id, month, year,
          payrollData.basic_salary, payrollData.dearness_allowance,
          payrollData.house_rent_allowance, payrollData.other_allowances,
          payrollData.gross_salary, payrollData.epf_contribution,
          payrollData.esi_contribution, payrollData.professional_tax,
          payrollData.income_tax, payrollData.other_deductions,
          payrollData.total_deductions, payrollData.net_salary,
          payrollData.working_days, payrollData.paid_days, 'draft'
        ]
      );

      generatedPayrolls.push(insertResult.rows[0]);
    }

    res.status(201).json({
      message: `Payroll generated for ${generatedPayrolls.length} employees`,
      payrolls: generatedPayrolls,
    });
  } catch (error) {
    console.error('Error generating payroll:', error);
    res.status(500).json({ error: 'Failed to generate payroll' });
  }
});

router.put('/:id/approve', async (req, res) => {
  try {
    const result = await pool.query(
      'UPDATE payroll SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 AND tenant_id = $3 RETURNING *',
      ['approved', req.params.id, req.tenant_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Payroll record not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error approving payroll:', error);
    res.status(500).json({ error: 'Failed to approve payroll' });
  }
});

module.exports = router;
