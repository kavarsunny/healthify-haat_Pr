import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Users, Smile, Target } from 'lucide-react';
import About from './About';
import Mission from './Mission';
import Approach from './Approach';
import Contact from './Contact';
import './Home.css';

const Home = () => {
  return (
    <div id="home" className="home-container">
      {/* Hero Section */}
      <section className="hero-section container">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="text-primary">New Start of </span>
            <span className="text-accent">Healthy Generous</span>
          </h1>
          <p className="hero-text">
            Building a healthier tomorrow by promoting wellness, nourishing communities and inspiring a better way of living.
          </p>
          <a href="#about" className="btn btn-primary hero-btn mt-4">
            Know More About Us <ArrowRight size={18} />
          </a>
        </div>

        <div className="hero-images">
          <div className="home-master-image">
            <img src="/image/image4.png" alt="Healthify Haat Home" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section container">
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-content">
              <h3>Nourishing Lives</h3>
              <p>Promoting natural and balanced living for long-term well-being.</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-content">
              <h3 className="text-accent">Strengthening Communities</h3>
              <p>Empowering communities through awareness, support and togetherness.</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-content">
              <h3>Inspiring Wellness</h3>
              <p>Encouraging healthy habits for a fitter, happier and healthier life.</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-content">
              <h3 className="text-accent">Creating Impact</h3>
              <p>Working towards a sustainable and healthier future for all.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Render all sections on the same page */}
      <About />
      <Mission />
      <Approach />
      <Contact />
    </div>
  );
};

export default Home;
