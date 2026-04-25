import React, { useState, useEffect } from 'react';
import { Download, CheckCircle } from 'lucide-react';
import { payrollAPI } from '../api';
import './Payroll.css';

function Payroll() {
  const [payrolls, setPayrolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchPayroll();
  }, [month, year]);

  const fetchPayroll = async () => {
    try {
      const response = await payrollAPI.getAll({ month, year });
      setPayrolls(response.data);
    } catch (err) {
      setError('Failed to load payroll');
    } finally {
      setLoading(false);
    }
  };

  const handleGeneratePayroll = async () => {
    if (window.confirm(`Generate payroll for ${month}/${year}?`)) {
      setGenerating(true);
      try {
        await payrollAPI.generate({ month, year });
        fetchPayroll();
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to generate payroll');
      } finally {
        setGenerating(false);
      }
    }
  };

  const handleApprove = async (id) => {
    if (window.confirm('Approve this payroll?')) {
      try {
        await payrollAPI.approve(id);
        fetchPayroll();
      } catch (err) {
        setError('Failed to approve payroll');
      }
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      draft: 'badge-warning',
      approved: 'badge-success',
      paid: 'badge-info',
    };
    return badges[status] || 'badge-info';
  };

  if (loading) {
    return <div className="container"><p>Loading payroll...</p></div>;
  }

  return (
    <div className="container">
      <div className="page-header flex-between">
        <div>
          <h1>Payroll</h1>
          <p>Manage monthly payroll and salary calculations</p>
        </div>
        <button className="btn btn-primary" onClick={handleGeneratePayroll} disabled={generating}>
          {generating ? 'Generating...' : 'Generate Payroll'}
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <div className="filter-row">
          <div className="form-group">
            <label>Month</label>
            <select value={month} onChange={(e) => setMonth(parseInt(e.target.value))}>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(m => (
                <option key={m} value={m}>{new Date(2024, m - 1).toLocaleString('default', { month: 'long' })}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Year</label>
            <select value={year} onChange={(e) => setYear(parseInt(e.target.value))}>
              {[2024, 2025, 2026].map(y => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="payroll-summary">
          <div className="summary-item">
            <label>Total Gross Salary</label>
            <p>₹{payrolls.reduce((sum, p) => sum + (p.gross_salary || 0), 0).toLocaleString()}</p>
          </div>
          <div className="summary-item">
            <label>Total Deductions</label>
            <p>₹{payrolls.reduce((sum, p) => sum + (p.total_deductions || 0), 0).toLocaleString()}</p>
          </div>
          <div className="summary-item">
            <label>Total Net Salary</label>
            <p>₹{payrolls.reduce((sum, p) => sum + (p.net_salary || 0), 0).toLocaleString()}</p>
          </div>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Basic</th>
              <th>Gross</th>
              <th>Deductions</th>
              <th>Net Salary</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {payrolls.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center">No payroll records found</td>
              </tr>
            ) : (
              payrolls.map(payroll => (
                <tr key={payroll.id}>
                  <td>{payroll.first_name} {payroll.last_name}</td>
                  <td>₹{payroll.basic_salary?.toLocaleString()}</td>
                  <td>₹{payroll.gross_salary?.toLocaleString()}</td>
                  <td>₹{payroll.total_deductions?.toLocaleString()}</td>
                  <td className="net-salary">₹{payroll.net_salary?.toLocaleString()}</td>
                  <td><span className={`badge ${getStatusBadge(payroll.status)}`}>{payroll.status}</span></td>
                  <td>
                    {payroll.status === 'draft' && (
                      <button className="btn-icon" onClick={() => handleApprove(payroll.id)}>
                        <CheckCircle size={16} />
                      </button>
                    )}
                    <button className="btn-icon">
                      <Download size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {payrolls.length > 0 && (
        <div className="card">
          <h2>Payroll Breakdown Details</h2>
          <div className="breakdown-grid">
            <div className="breakdown-item">
              <h4>Earnings</h4>
              <ul>
                <li>Basic Salary: ₹{payrolls.reduce((sum, p) => sum + (p.basic_salary || 0), 0).toLocaleString()}</li>
                <li>Dearness Allowance: ₹{payrolls.reduce((sum, p) => sum + (p.dearness_allowance || 0), 0).toLocaleString()}</li>
                <li>House Rent Allowance: ₹{payrolls.reduce((sum, p) => sum + (p.house_rent_allowance || 0), 0).toLocaleString()}</li>
              </ul>
            </div>
            <div className="breakdown-item">
              <h4>Deductions</h4>
              <ul>
                <li>EPF: ₹{payrolls.reduce((sum, p) => sum + (p.epf_contribution || 0), 0).toLocaleString()}</li>
                <li>ESI: ₹{payrolls.reduce((sum, p) => sum + (p.esi_contribution || 0), 0).toLocaleString()}</li>
                <li>Professional Tax: ₹{payrolls.reduce((sum, p) => sum + (p.professional_tax || 0), 0).toLocaleString()}</li>
                <li>Income Tax: ₹{payrolls.reduce((sum, p) => sum + (p.income_tax || 0), 0).toLocaleString()}</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Payroll;
