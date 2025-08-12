// src/components/Navbar.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail'); // optional
    navigate('/login');
  };

  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link to="/" className="brand">PortfolioBuilder</Link>
        <div className="nav-links">
          {token ? (
            <>
              <Link to="/me" className="btn">My Dashboard</Link>
              <button className="btn ghost" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn">Login</Link>
              <Link to="/register" className="btn ghost">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
