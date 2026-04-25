import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Menu } from 'lucide-react';
import './Navbar.css';

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = React.useState(false);

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/dashboard" className="navbar-logo">
          <span className="logo-icon">⚡</span>
          HRFlow
        </Link>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          <Menu size={24} />
        </button>

        <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <li><Link to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link></li>
          <li><Link to="/employees" onClick={() => setMenuOpen(false)}>Employees</Link></li>
          <li><Link to="/attendance" onClick={() => setMenuOpen(false)}>Attendance</Link></li>
          <li><Link to="/payroll" onClick={() => setMenuOpen(false)}>Payroll</Link></li>
          <li><Link to="/epf" onClick={() => setMenuOpen(false)}>EPF</Link></li>
          <li><Link to="/esi" onClick={() => setMenuOpen(false)}>ESI</Link></li>
        </ul>

        <div className="navbar-user">
          <span className="user-name">{user?.first_name} {user?.last_name}</span>
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
