import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { User, Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ onOpenConnect }) => {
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
          <button onClick={onOpenConnect} className="btn btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.9rem', marginLeft: '1rem' }}>Connect With Us</button>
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
          <button onClick={() => { onOpenConnect(); closeMobileMenu(); }} className="btn btn-primary" style={{ marginTop: '0.5rem', padding: '0.8rem', justifyContent: 'center' }}>Connect With Us</button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
