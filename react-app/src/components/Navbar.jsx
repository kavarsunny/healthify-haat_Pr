import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { User, Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="navbar-container">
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

        </nav>
      </div>
    </header>
  );
};

export default Navbar;
