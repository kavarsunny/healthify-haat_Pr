import React from 'react';
import {
  Leaf, Users, Sprout, HardHat, BookOpen,
  HandHeart, Presentation, PackageOpen, Heart, Quote
} from 'lucide-react';
import './About.css';
import './Mission.css';
import './Approach.css';

const About = () => {
  return (
    <div id="about" className="about-container">
      {/* ── About Us Hero ── */}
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

      {/* ── Our Beliefs ── */}
      <section className="beliefs-section container">
        <div className="beliefs-inner card">
          <div className="beliefs-image-wrapper">
            <img src="/image/image-copy-2.png" alt="Grains field" className="grains-img" />
            <div className="beliefs-badge bg-primary">
              <p>Trust in Food.</p>
              <p>Respect for Farmers &amp; Sellers.</p>
              <p>Healthier Future.</p>
              <Leaf size={24} className="badge-icon" />
            </div>
          </div>

          <div className="beliefs-content">
            <h2 className="h2">Our Beliefs</h2>
            <div className="title-divider-small"></div>

            <p className="beliefs-intro text-muted">
              We believe that every family deserves food they can trust, and every farmer and seller deserves recognition for the care and dedication behind what they grow and provide.
            </p>

            <div className="belief-item">
              <div className="belief-icon bg-green-light">
                <i className="fa-regular fa-user" style={{ fontSize: '24px', color: 'var(--color-primary)' }}></i>
              </div>
              <p className="text-muted">
                Today, consumers often don't know where their food comes from, while genuine farmers and sellers struggle to receive the identity, appreciation, and opportunities they truly deserve.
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

      {/* ── Our Mission (merged) ── */}
      <div className="mission-container">
        <section className="mission-header container">
          <div className="mission-title-wrapper">
            <Leaf className="title-leaf text-primary" size={24} />
            <h2 className="h2">Our Mission</h2>
            <Leaf className="title-leaf text-primary" size={24} />
          </div>
          <p className="mission-intro text-muted">
            To create a community where healthy living becomes a way of life not just a choice. Through awareness, education, and access to trusted chemical-free products, we aim to help people make informed decisions about their health while encouraging farming practices that protect our soil, our environment, and future generations.
          </p>
        </section>

        <section className="mission-pillars container">
          <div className="pillar-item">
            <div className="pillar-icon-wrapper bg-green-light">
              <div className="pillar-icon bg-primary">
                <Sprout size={32} color="white" />
              </div>
            </div>
            <h3 className="text-primary">Healthy Living</h3>
            <p className="text-muted">Promoting natural and chemical-free food for better health.</p>
          </div>

          <div className="pillar-item">
            <div className="pillar-icon-wrapper bg-orange-light">
              <div className="pillar-icon bg-accent">
                <HardHat size={32} color="white" />
              </div>
            </div>
            <h3 className="text-accent">Empowering Farmers &amp; Sellers</h3>
            <p className="text-muted">Supporting honest farmers and sellers and giving them the recognition they deserve.</p>
          </div>

          <div className="pillar-item">
            <div className="pillar-icon-wrapper bg-green-light">
              <div className="pillar-icon bg-primary">
                <Leaf size={32} color="white" />
              </div>
            </div>
            <h3 className="text-primary">Sustainable Future</h3>
            <p className="text-muted">Encouraging practices that protect our soil, environment and future.</p>
          </div>

          <div className="pillar-item">
            <div className="pillar-icon-wrapper bg-orange-light">
              <div className="pillar-icon bg-accent">
                <Users size={32} color="white" />
              </div>
            </div>
            <h3 className="text-accent">Stronger Together</h3>
            <p className="text-muted">Bringing consumers, farmers, sellers and organizations together for positive change.</p>
          </div>
        </section>

        <section className="community-section container">
          <div className="community-card card">
            <div className="community-content">
              <h2 className="h2 text-primary">More Than a Brand,</h2>
              <h2 className="h2 text-accent">A Community</h2>

              <p className="community-text text-muted">
                Healthify Haat is more than a brand. It is a community where conscious consumers, dedicated farmers, sellers, and responsible organizations come together with one common purpose - to create a healthier society, empower honest farmers and sellers, and build a future where trust is as important as the food on our plates.
              </p>

              <div className="community-quote bg-green-light">
                <Leaf className="quote-icon text-primary" size={24} />
                <p className="text-primary">
                  Together, we are not just changing the way food is sold, we are changing the way people connect with food, farmers, sellers, and health.
                </p>
              </div>
            </div>

            <div className="community-image">
              <img src="/image/image-copy-3.png" alt="Community watching sunset" />
            </div>
          </div>
        </section>
      </div>

      {/* ── Our Approach (merged) ── */}
      <div className="approach-container">
        <section className="approach-hero container">
          <div className="approach-hero-content">
            <div className="approach-subtitle">
              <span className="text-accent uppercase font-bold tracking-wider">OUR APPROACH</span>
              <Leaf size={20} className="text-primary" />
            </div>
            <h2 className="h1 mt-2">
              <span className="text-primary">We Work at</span><br />
              <span className="text-accent">Ground Level</span>
            </h2>
            <h3 className="h3 mt-2 text-primary">With Farmers &amp; Sellers. For Consumers. Together.</h3>

            <p className="mt-4 text-muted">
              We work closely with farmers and sellers at every step - from knowing their challenges to supporting natural and sustainable farming practices. By building strong relationships and understanding their needs, we help them grow better and live with dignity.
            </p>
            <p className="mt-2 text-muted">
              At the same time, we empower consumers with the right knowledge and access to truly chemical-free products, ensuring transparency, trust, and better health for every family.
            </p>
          </div>

          <div className="approach-hero-visual">
            <div className="approach-main-img">
              <img src="/image/image-copy-4.png" alt="Farmer and rep" />
            </div>

            <div className="floating-cards">
              <div className="floating-card bg-green-light">
                <div className="f-icon-wrap bg-primary">
                  <Leaf size={20} color="white" />
                </div>
                <div>
                  <h4 className="text-primary font-bold">Supporting Farmers &amp; Sellers</h4>
                  <p className="text-xs text-muted">We guide and support farmers and sellers in adopting natural, chemical-free and sustainable practices.</p>
                </div>
              </div>

              <div className="floating-card bg-orange-light">
                <div className="f-icon-wrap bg-accent">
                  <Users size={20} color="white" />
                </div>
                <div>
                  <h4 className="text-accent font-bold">Building Trust</h4>
                  <p className="text-xs text-muted">We ensure transparency in every process so consumers know exactly where their food comes from.</p>
                </div>
              </div>

              <div className="floating-card bg-green-light">
                <div className="f-icon-wrap bg-primary">
                  <BookOpen size={20} color="white" />
                </div>
                <div>
                  <h4 className="text-primary font-bold">Empowering Consumers</h4>
                  <p className="text-xs text-muted">We provide knowledge, awareness and access to real, chemical-free products for a healthier life.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="steps-section container">
          <div className="step-card">
            <img src="/image/image-copy-5.png" alt="Understanding Farmers" className="step-img" />
            <div className="step-icon">
              <HandHeart size={24} color="white" />
            </div>
            <h3 className="text-primary mt-2">Understanding Farmers &amp; Sellers</h3>
            <p className="text-sm text-muted">We listen, learn and understand the real needs and challenges of farmers and sellers.</p>
          </div>

          <div className="step-card">
            <img src="/image/image-copy-8.png" alt="Training & Guidance" className="step-img" />
            <div className="step-icon">
              <Presentation size={24} color="white" />
            </div>
            <h3 className="text-primary mt-2">Training &amp; Guidance</h3>
            <p className="text-sm text-muted">We provide knowledge and resources for natural and sustainable farming.</p>
          </div>

          <div className="step-card">
            <img src="/image/image-copy-7.png" alt="Bringing Goodness" className="step-img" />
            <div className="step-icon">
              <PackageOpen size={24} color="white" />
            </div>
            <h3 className="text-primary mt-2">Bringing Goodness to You</h3>
            <p className="text-sm text-muted">We connect healthy, chemical-free produce from farms to your homes.</p>
          </div>

          <div className="step-card">
            <img src="/image/image-copy-6.png" alt="Healthier Families" className="step-img" />
            <div className="step-icon">
              <Heart size={24} color="white" />
            </div>
            <h3 className="text-primary mt-2">Healthier Families</h3>
            <p className="text-sm text-muted">We help families make better food choices for a healthier tomorrow.</p>
          </div>
        </section>

        <section className="container mt-12 mb-12">
          <div className="stats-banner">
            <div className="stats-quote">
              <Quote size={40} className="text-primary opacity-20 flex-shrink-0" />
              <p className="text-lg font-bold text-muted ml-4 leading-relaxed">
                From the soil to your table,<br />
                we build the bridge of trust and care.
              </p>
            </div>

            <div className="stats-items">
              <div className="stat-item">
                <div className="stat-icon-wrap">
                  <Users size={32} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-primary h3">100+</h3>
                  <p className="text-sm font-bold text-dark">Farmers &amp; Sellers Connected</p>
                  <p className="text-xs text-muted">Partnering with dedicated farmers and sellers across India.</p>
                </div>
              </div>

              <div className="stat-item">
                <div className="stat-icon-wrap">
                  <Leaf size={32} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-primary h3">Growing Together</h3>
                  <p className="text-xs text-muted mt-1">Creating a sustainable and healthy future for all.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
