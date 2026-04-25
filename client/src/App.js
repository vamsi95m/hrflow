import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Attendance from './pages/Attendance';
import Payroll from './pages/Payroll';
import EPF from './pages/EPF';
import ESI from './pages/ESI';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import About from './pages/About';
import Contact from './pages/Contact';
import Home from './pages/Home';
import Navbar from './components/Navbar';

// HRFlow - Multi-tenant HR Management System

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    const adminToken = localStorage.getItem('admin_token');
    const adminData = localStorage.getItem('admin');

    if (adminToken && adminData) {
      setIsAdminAuthenticated(true);
      setAdmin(JSON.parse(adminData));
    } else if (token && userData) {
      setIsAuthenticated(true);
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const handleLogin = (token, userData) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setIsAuthenticated(true);
    setUser(userData);
  };

  const handleAdminLogin = (token, adminData) => {
    localStorage.setItem('admin_token', token);
    localStorage.setItem('admin', JSON.stringify(adminData));
    setIsAdminAuthenticated(true);
    setAdmin(adminData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin');
    setIsAuthenticated(false);
    setUser(null);
    setIsAdminAuthenticated(false);
    setAdmin(null);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <Router>
      {isAuthenticated && <Navbar user={user} onLogout={handleLogout} />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        
        <Route path="/admin/login" element={!isAdminAuthenticated ? <AdminLogin onAdminLogin={handleAdminLogin} /> : <Navigate to="/admin/dashboard" />} />
        <Route path="/admin/dashboard" element={isAdminAuthenticated ? <AdminDashboard /> : <Navigate to="/admin/login" />} />
        
        <Route path="/login" element={!isAuthenticated ? <Login onLogin={handleLogin} /> : <Navigate to="/dashboard" />} />
        <Route path="/register" element={!isAuthenticated ? <Register onRegister={handleLogin} /> : <Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/employees" element={isAuthenticated ? <Employees /> : <Navigate to="/login" />} />
        <Route path="/attendance" element={isAuthenticated ? <Attendance /> : <Navigate to="/login" />} />
        <Route path="/payroll" element={isAuthenticated ? <Payroll /> : <Navigate to="/login" />} />
        <Route path="/epf" element={isAuthenticated ? <EPF /> : <Navigate to="/login" />} />
        <Route path="/esi" element={isAuthenticated ? <ESI /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
