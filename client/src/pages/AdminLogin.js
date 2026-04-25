import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { adminAPI } from '../api';
import './Auth.css';

function AdminLogin({ onAdminLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await adminAPI.login({ email, password });
      onAdminLogin(response.data.token, response.data.admin);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>HRFlow Admin</h1>
          <p>Super Admin Portal</p>
        </div>

        <form onSubmit={handleSubmit}>
          <h2>Admin Login</h2>

          {error && <div className="alert alert-error">{error}</div>}

          <div className="info-box">
            <p><strong>Demo Credentials:</strong></p>
            <p>Email: admin@hrsaas.com</p>
            <p>Password: admin123</p>
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="admin@hrsaas.com"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Logging in...' : 'Login as Admin'}
          </button>
        </form>

        <p className="auth-footer">
          Not an admin? <Link to="/login">Login as Tenant</Link>
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;
