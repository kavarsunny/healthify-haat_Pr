import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { User, Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = ({ onOpenConnect }) => {
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // If we scroll down past 100px, hide the navbar. Otherwise, show it.
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`navbar-container ${isVisible ? '' : 'navbar-hidden'}`}>
      <div className="container flex justify-between items-center navbar-inner">
        <a href="#home" className="logo" onClick={closeMobileMenu}>
          <img src="/image/logo.png" alt="Healthify Haat Logo" className="logo-img" />
        </a>
        
        {/* Desktop Navigation */}
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#mission">Our Mission</a>
          <a href="#approach">Our Approach</a>
          <a href="#contact">Contact</a>
          <a href="/shop">Shop</a>
          <a href="/orders">Orders</a>
          <button onClick={onOpenConnect} className="btn btn-primary" style={{ padding: '0.45rem 1.1rem', fontSize: '0.9rem' }}>Connect With Us</button>

          {user ? (
            <div className="nav-user-actions">
              {user.role === 'superuser' && (
                <a href="/admin" className="navbar-admin-badge" title="Go to Admin Panel">👑 ADMIN</a>
              )}
              <button onClick={logout} className="nav-logout-btn" title="Log Out">
                <LogOut size={15} />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <a href="/login" className="nav-login-link">Login</a>
          )}
        </nav>


        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={toggleMobileMenu} aria-label="Toggle mobile menu">
          {isMobileMenuOpen ? <X size={28} className="text-primary" /> : <Menu size={28} className="text-primary" />}
        </button>
      </div>

      {/* Mobile Navigation Overlay */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav-links">
          <a href="#home" onClick={closeMobileMenu}>Home</a>
          <a href="#about" onClick={closeMobileMenu}>About Us</a>
          <a href="#mission" onClick={closeMobileMenu}>Our Mission</a>
          <a href="#approach" onClick={closeMobileMenu}>Our Approach</a>
          <a href="#contact" onClick={closeMobileMenu}>Contact</a>
          <a href="/shop" onClick={closeMobileMenu}>Shop</a>
          <a href="/orders" onClick={closeMobileMenu}>Orders</a>
          {user ? (
            <>
              {user.role === 'superuser' && (
                <a href="/admin" onClick={closeMobileMenu} className="navbar-admin-badge" style={{ alignSelf: 'flex-start', marginTop: '0.25rem' }}>👑 ADMIN DASHBOARD</a>
              )}
              <button
                onClick={() => { logout(); closeMobileMenu(); }}
                className="btn btn-logout-mobile"
                style={{ marginTop: '0.5rem', padding: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
              >
                <LogOut size={16} /> Logout ({user.name?.split(' ')[0]})
              </button>
            </>
          ) : (
            <a href="/login" onClick={closeMobileMenu} style={{ fontWeight: 600 }}>Login</a>
          )}
          <button onClick={() => { onOpenConnect(); closeMobileMenu(); }} className="btn btn-primary" style={{ marginTop: '0.5rem', padding: '0.8rem', justifyContent: 'center' }}>Connect With Us</button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
