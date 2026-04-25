import React, { useState, useEffect } from 'react';
import { Users, Calendar, FileText, TrendingUp, AlertCircle } from 'lucide-react';
import { tenantAPI } from '../api';
import './Dashboard.css';

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await tenantAPI.getDashboard();
      setDashboardData(response.data);
      setError('');
    } catch (err) {
      console.error('Dashboard error:', err);
      setDashboardData({
        total_employees: 0,
        attendance_today: 0,
        pending_payroll: 0,
        pending_epf: 0,
        pending_esi: 0,
      });
      setError('');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container"><p>Loading dashboard...</p></div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome to your HR Management System</p>
      </div>

      <div className="grid">
        <div className="stat-card">
          <div className="stat-icon employees">
            <Users size={24} />
          </div>
          <h3>Total Employees</h3>
          <div className="value">{dashboardData?.total_employees || 0}</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon attendance">
            <Calendar size={24} />
          </div>
          <h3>Present Today</h3>
          <div className="value">{dashboardData?.attendance_today || 0}</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon payroll">
            <FileText size={24} />
          </div>
          <h3>Pending Payroll</h3>
          <div className="value">{dashboardData?.pending_payroll || 0}</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon epf">
            <TrendingUp size={24} />
          </div>
          <h3>Pending EPF</h3>
          <div className="value">{dashboardData?.pending_epf || 0}</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon esi">
            <AlertCircle size={24} />
          </div>
          <h3>Pending ESI</h3>
          <div className="value">{dashboardData?.pending_esi || 0}</div>
        </div>
      </div>

      <div className="card">
        <h2>Quick Actions</h2>
        <div className="quick-actions">
          <a href="/employees" className="action-link">
            <span>👥</span>
            <div>
              <h4>Manage Employees</h4>
              <p>Add, edit, or view employee information</p>
            </div>
          </a>
          <a href="/attendance" className="action-link">
            <span>📅</span>
            <div>
              <h4>Mark Attendance</h4>
              <p>Record daily attendance for employees</p>
            </div>
          </a>
          <a href="/payroll" className="action-link">
            <span>💰</span>
            <div>
              <h4>Generate Payroll</h4>
              <p>Create and approve monthly payroll</p>
            </div>
          </a>
          <a href="/epf" className="action-link">
            <span>🏦</span>
            <div>
              <h4>EPF Management</h4>
              <p>Manage Employee Provident Fund</p>
            </div>
          </a>
          <a href="/esi" className="action-link">
            <span>🛡️</span>
            <div>
              <h4>ESI Management</h4>
              <p>Manage Employee State Insurance</p>
            </div>
          </a>
        </div>
      </div>

      <div className="card">
        <h2>System Information</h2>
        <div className="info-grid">
          <div className="info-item">
            <label>Version</label>
            <p>1.0.0</p>
          </div>
          <div className="info-item">
            <label>Status</label>
            <p><span className="badge badge-success">Active</span></p>
          </div>
          <div className="info-item">
            <label>Last Updated</label>
            <p>{new Date().toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
