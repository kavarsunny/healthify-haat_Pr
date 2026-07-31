import React from 'react';
import { Leaf, Users, Sprout, HardHat } from 'lucide-react';
import './Mission.css';

const Mission = () => {
  return (
    <div id="mission" className="mission-container">
      {/* Header Section */}
      <section className="mission-header container">
        <div className="mission-title-wrapper">
          <Leaf className="title-leaf text-primary" size={24} />
          <h1 className="h2">Our Mission</h1>
          <Leaf className="title-leaf text-primary" size={24} />
        </div>
        <p className="mission-intro text-muted">
          To create a community where healthy living becomes a way of life not just a choice. Through awareness, education, and access to trusted chemical-free products, we aim to help people make informed decisions about their health while encouraging farming practices that protect our soil, our environment, and future generations.
        </p>
      </section>

      {/* Four Pillars */}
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
          <h3 className="text-accent">Empowering Farmers</h3>
          <p className="text-muted">Supporting honest farmers and giving them the recognition they deserve.</p>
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
          <p className="text-muted">Bringing consumers, farmers and organizations together for positive change.</p>
        </div>
      </section>

      {/* Community Section */}
      <section className="community-section container">
        <div className="community-card card">
          <div className="community-content">
            <h2 className="h2 text-primary">More Than a Brand,</h2>
            <h2 className="h2 text-accent">A Community</h2>
            
            <p className="community-text text-muted">
              Healthify Haat is more than a brand. It is a community where conscious consumers, dedicated farmers, and responsible organizations come together with one common purpose - to create a healthier society, empower honest farmers, and build a future where trust is as important as the food on our plates.
            </p>

            <div className="community-quote bg-green-light">
              <Leaf className="quote-icon text-primary" size={24} />
              <p className="text-primary">
                Together, we are not just changing the way food is sold, we are changing the way people connect with food, farmers, and health.
              </p>
            </div>
          </div>

          <div className="community-image">
             <img src="/image/image-copy-3.png" alt="Community watching sunset" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Mission;
