import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { User, Menu, X, LogOut, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import './Navbar.css';

const Navbar = ({ onOpenConnect }) => {
  const { user, logout } = useAuth();
  const { lang, openLangPopup, t } = useLanguage();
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
          <a href="#home">{t('navHome')}</a>
          <a href="/shop">{t('navShop')}</a>
          <a href="/sellers">Know Your Seller</a>
          <a href="/orders">{t('navOrders')}</a>
          <a href="#about">{t('navAbout')}</a>
          <a href="#contact">{t('navContact')}</a>
          <button
            type="button"
            onClick={openLangPopup}
            className="nav-lang-btn"
            title="Change Language"
          >
            <Globe size={15} />
            <span>{lang === 'hi' ? 'हिंदी' : lang === 'gu' ? 'ગુજરાતી' : 'EN'}</span>
          </button>

          {user ? (
            <div className="nav-user-actions">
              {user.role === 'superuser' && (
                <a href="/admin" className="navbar-admin-badge" title="Go to Admin Panel">👑 ADMIN</a>
              )}
              <button onClick={logout} className="nav-logout-btn" title="Log Out">
                <LogOut size={15} />
                <span>{t('navLogout')}</span>
              </button>
            </div>
          ) : (
            <a href="/login" className="nav-login-link">{t('navLogin')}</a>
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
          <a href="#home" onClick={closeMobileMenu}>{t('navHome')}</a>
          <a href="/shop" onClick={closeMobileMenu}>{t('navShop')}</a>
          <a href="/sellers" onClick={closeMobileMenu}>Know Your Seller</a>
          <a href="/orders" onClick={closeMobileMenu}>{t('navOrders')}</a>
          <a href="#about" onClick={closeMobileMenu}>{t('navAbout')}</a>
          <a href="#contact" onClick={closeMobileMenu}>{t('navContact')}</a>
          <button
            type="button"
            onClick={() => { openLangPopup(); closeMobileMenu(); }}
            className="nav-lang-btn"
            style={{ alignSelf: 'flex-start' }}
          >
            <Globe size={15} />
            <span>{lang === 'hi' ? 'भाषा: हिंदी' : lang === 'gu' ? 'ભાષા: ગુજરાતી' : 'Language: English'}</span>
          </button>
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
                <LogOut size={16} /> {t('navLogout')} ({user.name?.split(' ')[0]})
              </button>
            </>
          ) : (
            <a href="/login" onClick={closeMobileMenu} style={{ fontWeight: 600 }}>{t('navLogin')}</a>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
