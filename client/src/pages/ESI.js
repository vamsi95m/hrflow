import React, { useState, useEffect } from 'react';
import { CheckCircle } from 'lucide-react';
import { esiAPI } from '../api';
import './ESI.css';

function ESI() {
  const [esiRecords, setEsiRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchESI();
  }, [month, year]);

  const fetchESI = async () => {
    try {
      const response = await esiAPI.getAll({ month, year });
      setEsiRecords(response.data);
    } catch (err) {
      setError('Failed to load ESI records');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateESI = async () => {
    if (window.confirm(`Generate ESI for ${month}/${year}?`)) {
      setGenerating(true);
      try {
        await esiAPI.generate({ month, year });
        fetchESI();
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to generate ESI');
      } finally {
        setGenerating(false);
      }
    }
  };

  const handleApprove = async (id) => {
    if (window.confirm('Approve this ESI record?')) {
      try {
        await esiAPI.approve(id);
        fetchESI();
      } catch (err) {
        setError('Failed to approve ESI record');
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
    return <div className="container"><p>Loading ESI records...</p></div>;
  }

  return (
    <div className="container">
      <div className="page-header flex-between">
        <div>
          <h1>ESI Management</h1>
          <p>Employee State Insurance Records</p>
        </div>
        <button className="btn btn-primary" onClick={handleGenerateESI} disabled={generating}>
          {generating ? 'Generating...' : 'Generate ESI'}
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

        <div className="esi-summary">
          <div className="summary-item">
            <label>Total Employee Contribution</label>
            <p>₹{esiRecords.reduce((sum, e) => sum + (e.employee_contribution || 0), 0).toLocaleString()}</p>
          </div>
          <div className="summary-item">
            <label>Total Employer Contribution</label>
            <p>₹{esiRecords.reduce((sum, e) => sum + (e.employer_contribution || 0), 0).toLocaleString()}</p>
          </div>
          <div className="summary-item">
            <label>Total Contribution</label>
            <p>₹{esiRecords.reduce((sum, e) => sum + (e.total_contribution || 0), 0).toLocaleString()}</p>
          </div>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Employee Contribution</th>
              <th>Employer Contribution</th>
              <th>Total Contribution</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {esiRecords.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center">No ESI records found</td>
              </tr>
            ) : (
              esiRecords.map(record => (
                <tr key={record.id}>
                  <td>{record.first_name} {record.last_name}</td>
                  <td>₹{record.employee_contribution?.toLocaleString()}</td>
                  <td>₹{record.employer_contribution?.toLocaleString()}</td>
                  <td>₹{record.total_contribution?.toLocaleString()}</td>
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
        <h2>ESI Information</h2>
        <div className="info-section">
          <h3>Employee State Insurance (ESI)</h3>
          <p>
            The Employee State Insurance (ESI) scheme is a social security and health insurance scheme 
            for Indian workers. It provides medical and cash benefits to workers and their dependents.
          </p>
          <ul>
            <li><strong>Employee Contribution:</strong> 0.75% of gross salary (for wages up to ₹21,000)</li>
            <li><strong>Employer Contribution:</strong> 3.25% of gross salary</li>
            <li><strong>Eligibility:</strong> Employees earning up to ₹21,000 per month</li>
            <li><strong>Benefits:</strong> Medical benefits, disability benefits, maternity benefits, etc.</li>
            <li><strong>Coverage:</strong> Covers the employee and their dependents</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ESI;
