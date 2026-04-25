import React, { useState, useEffect } from 'react';
import { CheckCircle } from 'lucide-react';
import { epfAPI } from '../api';
import './EPF.css';

function EPF() {
  const [epfRecords, setEpfRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchEPF();
  }, [month, year]);

  const fetchEPF = async () => {
    try {
      const response = await epfAPI.getAll({ month, year });
      setEpfRecords(response.data);
    } catch (err) {
      setError('Failed to load EPF records');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateEPF = async () => {
    if (window.confirm(`Generate EPF for ${month}/${year}?`)) {
      setGenerating(true);
      try {
        await epfAPI.generate({ month, year });
        fetchEPF();
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to generate EPF');
      } finally {
        setGenerating(false);
      }
    }
  };

  const handleApprove = async (id) => {
    if (window.confirm('Approve this EPF record?')) {
      try {
        await epfAPI.approve(id);
        fetchEPF();
      } catch (err) {
        setError('Failed to approve EPF record');
      }
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'badge-warning',
      approved: 'badge-success',
      submitted: 'badge-info',
    };
    return badges[status] || 'badge-info';
  };

  if (loading) {
    return <div className="container"><p>Loading EPF records...</p></div>;
  }

  return (
    <div className="container">
      <div className="page-header flex-between">
        <div>
          <h1>EPF Management</h1>
          <p>Employee Provident Fund Records</p>
        </div>
        <button className="btn btn-primary" onClick={handleGenerateEPF} disabled={generating}>
          {generating ? 'Generating...' : 'Generate EPF'}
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

        <div className="epf-summary">
          <div className="summary-item">
            <label>Total Employee Contribution</label>
            <p>₹{epfRecords.reduce((sum, e) => sum + (e.employee_contribution || 0), 0).toLocaleString()}</p>
          </div>
          <div className="summary-item">
            <label>Total Employer Contribution</label>
            <p>₹{epfRecords.reduce((sum, e) => sum + (e.employer_contribution || 0), 0).toLocaleString()}</p>
          </div>
          <div className="summary-item">
            <label>Total Contribution</label>
            <p>₹{epfRecords.reduce((sum, e) => sum + (e.total_contribution || 0), 0).toLocaleString()}</p>
          </div>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Employee Contribution</th>
              <th>Employer Contribution</th>
              <th>Total Contribution</th>
              <th>Balance</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {epfRecords.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center">No EPF records found</td>
              </tr>
            ) : (
              epfRecords.map(record => (
                <tr key={record.id}>
                  <td>{record.first_name} {record.last_name}</td>
                  <td>₹{record.employee_contribution?.toLocaleString()}</td>
                  <td>₹{record.employer_contribution?.toLocaleString()}</td>
                  <td>₹{record.total_contribution?.toLocaleString()}</td>
                  <td className="epf-balance">₹{record.epf_balance?.toLocaleString()}</td>
                  <td><span className={`badge ${getStatusBadge(record.status)}`}>{record.status}</span></td>
                  <td>
                    {record.status === 'pending' && (
                      <button className="btn-icon" onClick={() => handleApprove(record.id)}>
                        <CheckCircle size={16} />
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h2>EPF Information</h2>
        <div className="info-section">
          <h3>Employee Provident Fund (EPF)</h3>
          <p>
            The Employee Provident Fund (EPF) is a retirement benefit scheme for Indian workers. 
            The employee contributes 12% of their basic salary, and the employer also contributes 12% 
            (or 10% in some cases) to the EPF account.
          </p>
          <ul>
            <li><strong>Employee Contribution:</strong> 12% of basic salary</li>
            <li><strong>Employer Contribution:</strong> 12% of basic salary (or 10% for certain sectors)</li>
            <li><strong>Eligibility:</strong> All employees earning up to ₹15,000 per month</li>
            <li><strong>Withdrawal:</strong> Can be withdrawn after 5 years or upon retirement</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default EPF;
