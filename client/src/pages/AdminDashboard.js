import React, { useState, useEffect } from 'react';
import { Building2, Users, DollarSign, TrendingUp, Eye, Trash2 } from 'lucide-react';
import { adminAPI } from '../api';
import './AdminDashboard.css';

function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [tenants, setTenants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedTenant, setSelectedTenant] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [analyticsRes, tenantsRes] = await Promise.all([
        adminAPI.getAnalytics(),
        adminAPI.getTenants(),
      ]);
      setAnalytics(analyticsRes.data);
      setTenants(tenantsRes.data);
      setError('');
    } catch (err) {
      console.error('Error loading admin data:', err);
      setError('');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTenant = async (id) => {
    if (window.confirm('Are you sure you want to delete this tenant and all their data?')) {
      try {
        await adminAPI.deleteTenant(id);
        setTenants(tenants.filter(t => t.id !== id));
      } catch (err) {
        setError('Failed to delete tenant');
      }
    }
  };

  if (loading) {
    return <div className="container"><p>Loading admin dashboard...</p></div>;
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>⚡ HRFlow Admin Dashboard</h1>
        <p>Manage all clients and view system analytics</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {analytics && (
        <div className="grid">
          <div className="stat-card">
            <div className="stat-icon tenants">
              <Building2 size={24} />
            </div>
            <h3>Total Clients</h3>
            <div className="value">{analytics.total_tenants}</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon employees">
              <Users size={24} />
            </div>
            <h3>Total Employees</h3>
            <div className="value">{analytics.total_employees}</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon payroll">
              <DollarSign size={24} />
            </div>
            <h3>Total Payroll</h3>
            <div className="value">₹{(analytics.total_payroll / 100000).toFixed(1)}L</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon epf">
              <TrendingUp size={24} />
            </div>
            <h3>Total EPF</h3>
            <div className="value">₹{(analytics.total_epf / 100000).toFixed(1)}L</div>
          </div>
        </div>
      )}

      <div className="card">
        <h2>Recent Clients</h2>
        {analytics && analytics.recent_tenants.length > 0 && (
          <div className="recent-list">
            {analytics.recent_tenants.map(tenant => (
              <div key={tenant.id} className="recent-item">
                <div>
                  <h4>{tenant.company_name}</h4>
                  <p>{tenant.name}</p>
                  <small>{new Date(tenant.created_at).toLocaleDateString()}</small>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <h2>All Clients ({tenants.length})</h2>
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Company Name</th>
                <th>Contact</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Location</th>
                <th>Registered</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tenants.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center">No clients registered yet</td>
                </tr>
              ) : (
                tenants.map(tenant => (
                  <tr key={tenant.id}>
                    <td><strong>{tenant.company_name}</strong></td>
                    <td>{tenant.name}</td>
                    <td>{tenant.email}</td>
                    <td>{tenant.phone || '-'}</td>
                    <td>{tenant.city ? `${tenant.city}, ${tenant.state}` : '-'}</td>
                    <td>{new Date(tenant.created_at).toLocaleDateString()}</td>
                    <td>
                      <button 
                        className="btn-icon" 
                        onClick={() => setSelectedTenant(tenant)}
                        title="View Details"
                      >
                        <Eye size={16} />
                      </button>
                      <button 
                        className="btn-icon danger" 
                        onClick={() => handleDeleteTenant(tenant.id)}
                        title="Delete Tenant"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedTenant && (
        <div className="modal active">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{selectedTenant.company_name}</h2>
              <button className="modal-close" onClick={() => setSelectedTenant(null)}>×</button>
            </div>

            <div className="tenant-details">
              <div className="detail-row">
                <label>Company Name</label>
                <p>{selectedTenant.company_name}</p>
              </div>
              <div className="detail-row">
                <label>Contact Person</label>
                <p>{selectedTenant.name}</p>
              </div>
              <div className="detail-row">
                <label>Email</label>
                <p>{selectedTenant.email}</p>
              </div>
              <div className="detail-row">
                <label>Phone</label>
                <p>{selectedTenant.phone || 'N/A'}</p>
              </div>
              <div className="detail-row">
                <label>Industry</label>
                <p>{selectedTenant.industry || 'N/A'}</p>
              </div>
              <div className="detail-row">
                <label>Location</label>
                <p>{selectedTenant.city}, {selectedTenant.state} {selectedTenant.pincode}</p>
              </div>
              <div className="detail-row">
                <label>Employees Count</label>
                <p>{selectedTenant.employees_count || 'N/A'}</p>
              </div>
              <div className="detail-row">
                <label>GST Number</label>
                <p>{selectedTenant.gst_number || 'N/A'}</p>
              </div>
              <div className="detail-row">
                <label>PAN Number</label>
                <p>{selectedTenant.pan_number || 'N/A'}</p>
              </div>
              <div className="detail-row">
                <label>Registered Date</label>
                <p>{new Date(selectedTenant.created_at).toLocaleDateString()}</p>
              </div>
            </div>

            <button className="btn btn-secondary" onClick={() => setSelectedTenant(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
