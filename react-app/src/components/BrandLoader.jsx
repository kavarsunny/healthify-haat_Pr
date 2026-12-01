import React from 'react';
import './BrandLoader.css';

const BrandLoader = ({ label = 'Loading...', fullScreen = false }) => {
  return (
    <div className={`hh-loader-wrap ${fullScreen ? 'hh-loader-fullscreen' : ''}`} role="status" aria-live="polite">
      <div className="hh-loader-card">
        <div className="hh-loader-ring-wrap">
          <div className="hh-loader-ring" />
          <img
            src="/image/logo.png"
            alt="Healthify Haat Logo"
            className="hh-loader-logo"
          />
        </div>
        <div className="hh-loader-brand">
          <span className="hh-loader-brand-green">Healthify</span>{' '}
          <span className="hh-loader-brand-orange">Haat</span>
        </div>
        {label && <p className="hh-loader-text">{label}</p>}
      </div>
    </div>
  );
};

export default BrandLoader;
