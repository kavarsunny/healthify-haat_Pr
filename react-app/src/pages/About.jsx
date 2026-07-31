import React from 'react';
import { Leaf } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <div id="about" className="about-container">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container about-hero-inner">
          <div className="about-hero-content">
            <h1 className="h1">About Us</h1>
            <div className="title-divider">
              <span className="line"></span>
              <Leaf className="leaf-icon" size={24} />
              <span className="line"></span>
            </div>
            <h2 className="h3 mt-4 text-primary">Building a Healthier, Transparent Food Ecosystem for India</h2>
            <p className="mt-4 text-muted">
              Healthify Haat is a movement to build a healthier and more transparent food ecosystem for India.
            </p>
          </div>
          <div className="about-hero-bg">
            <img src="/image/image-copy.png" alt="Farmer holding grain" />
            <div className="fade-overlay"></div>
          </div>
        </div>
      </section>

      {/* Beliefs Section */}
      <section className="beliefs-section container">
        <div className="beliefs-inner card">
          <div className="beliefs-image-wrapper">
            <img src="/image/image-copy-2.png" alt="Grains field" className="grains-img" />
            <div className="beliefs-badge bg-primary">
              <p>Trust in Food.</p>
              <p>Respect for Farmers.</p>
              <p>Healthier Future.</p>
              <Leaf size={24} className="badge-icon" />
            </div>
          </div>
          
          <div className="beliefs-content">
            <h2 className="h2">Our Beliefs</h2>
            <div className="title-divider-small"></div>
            
            <p className="beliefs-intro text-muted">
              We believe that every family deserves food they can trust, and every farmer deserves recognition for the care and dedication behind what they grow.
            </p>

            <div className="belief-item">
              <div className="belief-icon bg-green-light">
                <i className="fa-regular fa-user" style={{ fontSize: '24px', color: 'var(--color-primary)' }}></i>
              </div>
              <p className="text-muted">
                Today, consumers often don't know where their food comes from, while genuine farmers struggle to receive the identity, appreciation, and opportunities they truly deserve.
              </p>
            </div>

            <div className="belief-item">
              <div className="belief-icon bg-orange-light">
                <i className="fa-regular fa-handshake" style={{ fontSize: '24px', color: 'var(--color-accent)' }}></i>
              </div>
              <p className="text-muted">
                We believe this gap can be bridged through trust, transparency, and shared responsibility.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
