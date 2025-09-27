import React from 'react';
import { useNavigate } from 'react-router-dom';
import "../styles/navbar1.css";

const Navbar1 = () => {
  const navigate = useNavigate();

  return (
    <header className="little-vitals-header">
      <div className="header-content">
        
        {/* Logo */}
        <div className="logo-container">
          <img
            src="https://cdn.builder.io/api/v1/image/assets/e09f38c6c5bb47fd98017c4c3e025f45/f3371de12e358be04297383e34cc19307ef92be4?placeholderIfAbsent=true"
            className="logo-image"
            alt="Little Vitals Logo"
          />
        </div>

        {/* Main Navigation with Auth + Admin */}
        <nav className="main-nav">
          <button className="nav-link" onClick={() => navigate('/')}>HOME</button>
          <button className="nav-link" onClick={() => navigate('/about')}>ABOUT US</button>
          <button className="nav-link" onClick={() => navigate('/contact')}>CONTACT US</button>

          {/* Sign In */}
          <button
            className="nav-link auth-button login-button"
            onClick={() => navigate('/signin')}
          >
            Sign In
          </button>

          {/* Admin */}
          <button
            className="nav-link auth-button admin-button"
            onClick={() => navigate('/admin-login', { state: { fromNavbar: true } })}
          >
            Admin
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar1;
